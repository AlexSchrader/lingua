-- Lingua — FEEDBACK from learners
-- Run once in the Supabase project: Dashboard → SQL Editor → paste → Run.
-- Safe to re-run. Run supabase/early-access.sql FIRST — this file uses its `access`
-- and `admins` tables: only people the invite gate let in (and the admin) can send.
--
-- WHAT IT DOES
--   * A signed-in learner with early access can send a short message from the app ("Send feedback"
--     in Settings, or the flag on any card). The app attaches where they were: the
--     screen, the lesson, the card, the app version.
--   * The admin (Alex) reads them in Settings → Feedback and ticks them off.
--   * Each new message can also be pushed to Alex's Telegram by api/feedback-notify.js
--     — optional, and only once per message. The message is marked relayed BEFORE the
--     Telegram call, so if Telegram is down that one ping is lost (never doubled);
--     the message itself is still in the inbox.
--
-- Nobody can read anyone else's feedback; learners cannot read even their own back
-- (they do not need to). All access is through the functions below.

create table if not exists public.feedback (
  id           bigint generated always as identity primary key,
  user_id      uuid references auth.users (id) on delete set null,
  username     text,
  message      text not null check (char_length(message) between 1 and 2000),
  context      jsonb not null default '{}'::jsonb,
  created_at   timestamptz not null default now(),
  notified_at  timestamptz,           -- pushed to Telegram (at most once)
  done_at      timestamptz            -- ticked off by the admin
);
alter table public.feedback enable row level security;
create index if not exists feedback_user_day on public.feedback (user_id, created_at);

-- Who may send: someone let in by the early-access gate (an `access` row that is not
-- revoked) or the admin. Checked HERE, not only in the app: sign-up is open at the
-- Supabase level, so an account made straight through the API with no invite — or a
-- learner Alex has removed — must not be able to reach his phone.
create or replace function public.feedback_allowed(p_uid uuid)
returns boolean
language sql stable security definer set search_path = public as $$
  select p_uid is not null and (
    exists (select 1 from public.access where user_id = p_uid and revoked_at is null)
    or exists (select 1 from public.admins where user_id = p_uid)
  )
$$;

-- The context, rebuilt on the server from the same short list of keys the app sends
-- (src/lib/feedback.js cleanContext): flat strings of at most 120 characters. A call
-- made around the app cannot store anything else.
create or replace function public.feedback_clean_context(p jsonb)
returns jsonb
language sql immutable as $$
  select coalesce(jsonb_object_agg(k, left(v #>> '{}', 120)), '{}'::jsonb)
  from jsonb_each(case when jsonb_typeof(p) = 'object' then p else '{}'::jsonb end) as e(k, v)
  where k = any (array['screen','lessonId','itemId','front','cardTitle','lang','version'])
    and jsonb_typeof(v) in ('string', 'number')
    and v #>> '{}' <> ''
$$;

-- Send one message. A cap of 20 a day per account stops a stuck button or a
-- curious script from flooding Alex's phone.
create or replace function public.submit_feedback(p_message text, p_context jsonb default '{}'::jsonb)
returns bigint
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_msg text := left(trim(coalesce(p_message, '')), 2000);
  v_id  bigint;
begin
  if v_uid is null then raise exception 'sign in first'; end if;
  if not public.feedback_allowed(v_uid) then raise exception 'no access'; end if;
  if v_msg = '' then raise exception 'empty message'; end if;
  -- One sender at a time, so parallel calls cannot all slip under the cap.
  perform pg_advisory_xact_lock(hashtext('feedback:' || v_uid::text));
  if (select count(*) from public.feedback
        where user_id = v_uid and created_at > now() - interval '1 day') >= 20 then
    raise exception 'too many today';
  end if;
  insert into public.feedback (user_id, username, message, context)
    values (
      v_uid,
      (select username from public.profiles where id = v_uid),
      v_msg,
      public.feedback_clean_context(p_context)
    )
    returning id into v_id;
  return v_id;
end;
$$;

-- For the Telegram relay (api/feedback-notify.js), called with the SENDER's own
-- token: returns their message once — and only once — then marks it relayed. So
-- the relay can only ever forward a message that exists, belongs to the caller and
-- has not been forwarded before.
create or replace function public.feedback_for_notify(p_id bigint)
returns json
language plpgsql security definer set search_path = public as $$
declare
  v public.feedback%rowtype;
begin
  update public.feedback set notified_at = now()
    where id = p_id and user_id = auth.uid() and notified_at is null
      and public.feedback_allowed(auth.uid())
    returning * into v;
  if not found then return null; end if;
  return json_build_object('id', v.id, 'username', v.username, 'message', v.message,
                           'context', v.context, 'created_at', v.created_at);
end;
$$;

-- Admin: the newest 100, open ones first.
create or replace function public.admin_feedback()
returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return coalesce((
    select json_agg(row_to_json(f) order by (f.done_at is not null), f.created_at desc)
    from (
      select id, username, message, context, created_at, done_at
      from public.feedback
      order by (done_at is not null), created_at desc
      limit 100
    ) f
  ), '[]'::json);
end;
$$;

create or replace function public.admin_feedback_done(p_id bigint, p_done boolean)
returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.feedback set done_at = case when p_done then now() else null end where id = p_id;
  return found;
end;
$$;

revoke all on function public.feedback_allowed(uuid) from public, anon, authenticated;
revoke all on function public.feedback_clean_context(jsonb) from public, anon, authenticated;
revoke all on function public.submit_feedback(text, jsonb) from public, anon, authenticated;
revoke all on function public.feedback_for_notify(bigint) from public, anon, authenticated;
revoke all on function public.admin_feedback() from public, anon, authenticated;
revoke all on function public.admin_feedback_done(bigint, boolean) from public, anon, authenticated;

grant execute on function public.submit_feedback(text, jsonb) to authenticated;
grant execute on function public.feedback_for_notify(bigint) to authenticated;
grant execute on function public.admin_feedback() to authenticated;
grant execute on function public.admin_feedback_done(bigint, boolean) to authenticated;
