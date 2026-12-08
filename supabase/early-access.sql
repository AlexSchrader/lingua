-- Lingua — EARLY ACCESS (invite codes)
-- Run once in the Supabase project: Dashboard → SQL Editor → paste → Run.
-- Safe to re-run. Run supabase/schema.sql first (it creates `profiles`).
--
-- WHAT IT DOES
--   * Lingua becomes invite-only. A signed-in account can use the app only if it
--     has a row in `access` (or is an admin).
--   * An invite code works ONCE, for whoever uses it first; anyone after is told it
--     has been used, and the admin's list shows who used it.
--   * A code can be LOCKED TO AN EMAIL. Then only an account with that email can use
--     it. Optional, because the admin will not always know the email. This holds
--     ONLY while Supabase checks that people own their email (Authentication →
--     Sign In / Providers → Email → "Confirm email" ON). With it off, anyone can sign
--     up claiming the invitee's email, and the lock stops nobody.
--   * Every account that exists when this is first run keeps its access (Alex,
--     and anyone he already let in — and anyone else who had made an account; check
--     Settings → Early access → People afterwards and remove strangers). That happens ONCE only — re-running this file
--     never re-opens the door for accounts made later without a code.
--   * The admin (Alex) makes codes, sees who used each one, and can switch a
--     person's access off and on again — all from Settings in the app.
--
-- WHAT IT DOES NOT DO
--   * It does not stop someone sharing their own username + password.
--   * The lesson content ships inside the app's code, which is public. This gate
--     decides who gets the app; it is not a vault around the content.
--
-- STEP 2 IS AT THE BOTTOM: make yourself the admin.

-- ---------------------------------------------------------------------------
-- Tables. Row-Level Security is ON with NO policies, so nobody can read or write
-- them directly — only through the functions below.
-- ---------------------------------------------------------------------------
create table if not exists public.invites (
  code        text primary key,                 -- 8 chars, stored without the dash
  note        text not null default '',         -- who it is for ("Sam from work")
  created_at  timestamptz not null default now(),
  created_by  uuid references auth.users (id) on delete set null,
  used_by     uuid references auth.users (id) on delete set null,
  used_at     timestamptz,
  disabled    boolean not null default false,    -- turned off before anyone used it
  email       text                               -- set = only an account with this email may use it
);
alter table public.invites enable row level security;
-- For a project that ran an earlier copy of this file before the email lock existed.
alter table public.invites add column if not exists email text;

create table if not exists public.access (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  granted_at  timestamptz not null default now(),
  via_code    text,                              -- null = had an account before invites
  revoked_at  timestamptz                        -- set = access switched off by the admin
);
alter table public.access enable row level security;

create table if not exists public.admins (
  user_id     uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

create table if not exists public.early_access_setup (
  id          integer primary key,
  done_at     timestamptz not null default now()
);
alter table public.early_access_setup enable row level security;

-- Keep every account that already exists. Once, ever: the marker row makes a
-- re-run skip this, so accounts created later still need a code.
do $$
begin
  if not exists (select 1 from public.early_access_setup where id = 1) then
    insert into public.access (user_id) select id from auth.users on conflict (user_id) do nothing;
    insert into public.early_access_setup (id) values (1);
  end if;
end $$;

-- One spelling of a code: upper case, letters and digits only ("abcd-2345" → "ABCD2345").
create or replace function public.invite_norm(p_code text)
returns text
language sql immutable set search_path = public as $$
  select upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
$$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- What the app asks on every launch: may this account use Lingua, and is it the admin?
create or replace function public.my_access()
returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'has_access',
      exists (select 1 from public.access where user_id = auth.uid() and revoked_at is null)
      or exists (select 1 from public.admins where user_id = auth.uid()),
    'is_admin',
      exists (select 1 from public.admins where user_id = auth.uid())
  );
$$;

-- Sign-up checks the code BEFORE creating an account, so nobody ends up with an
-- account that cannot get in. Answers only
-- 'ok' | 'used' | 'disabled' | 'wrong-account' | 'unknown'.
drop function if exists public.invite_status(text);
create or replace function public.invite_status(p_code text, p_email text default null)
returns text
language sql stable security definer set search_path = public as $$
  select case
    when i.code is null then 'unknown'
    when i.disabled then 'disabled'
    when i.used_at is not null then 'used'
    when i.email is not null and lower(trim(i.email)) <> lower(trim(coalesce(p_email, ''))) then 'wrong-account'
    else 'ok'
  end
  from (select 1) as one
  left join public.invites i on i.code = public.invite_norm(p_code);
$$;

-- Use a code for the signed-in account. Locks the row so two people racing for the
-- same code cannot both win.
create or replace function public.redeem_invite(p_code text)
returns text
language plpgsql security definer set search_path = public as $$
declare
  v_uid  uuid := auth.uid();
  v_code text := public.invite_norm(p_code);
  v_inv  public.invites%rowtype;
begin
  if v_uid is null then return 'signed-out'; end if;
  -- Already in (or the admin): nothing to spend.
  if exists (select 1 from public.access where user_id = v_uid and revoked_at is null)
     or exists (select 1 from public.admins where user_id = v_uid) then
    return 'ok';
  end if;
  select * into v_inv from public.invites where code = v_code for update;
  if not found then return 'unknown'; end if;
  if v_inv.disabled then return 'disabled'; end if;
  -- Used by ANYONE, including this account. A person whose access was switched off
  -- cannot switch it back on with their own old code; only a new code from the admin.
  -- Keyed on used_at, NOT used_by: used_by is cleared when that account is deleted
  -- (on delete set null), and a code must not come back to life when Alex deletes a
  -- test account.
  if v_inv.used_at is not null then return 'used'; end if;
  -- Locked to an email: checked against the account's own auth email, which the
  -- caller cannot choose for this call.
  if v_inv.email is not null and lower(trim(v_inv.email)) <>
     lower(trim(coalesce((select email from auth.users where id = v_uid), ''))) then
    return 'wrong-account';
  end if;
  update public.invites set used_by = v_uid, used_at = now() where code = v_code;
  insert into public.access (user_id, via_code) values (v_uid, v_code)
    on conflict (user_id) do update
      set via_code = excluded.via_code, granted_at = now(), revoked_at = null;
  return 'ok';
end;
$$;

-- ---------------------------------------------------------------------------
-- Admin only. Each one refuses anyone who is not in `admins`.
-- ---------------------------------------------------------------------------

-- A new code. 8 characters from 32 that cannot be confused when read aloud or
-- typed (no I, O, 0 or 1). The randomness comes from gen_random_uuid(), which uses
-- the database's secure random source; only the fully random bytes of the uuid are
-- used (bytes 6 and 8 carry version bits).
drop function if exists public.admin_create_invite(text);
create or replace function public.admin_create_invite(p_note text, p_email text default null)
returns text
language plpgsql volatile security definer set search_path = public as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  picks    constant int[] := array[0, 1, 2, 3, 4, 5, 10, 11];
  b bytea;
  c text;
  i int;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if nullif(trim(coalesce(p_email, '')), '') is not null and trim(p_email) !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'that email does not look right';
  end if;
  loop
    b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');
    c := '';
    foreach i in array picks loop
      c := c || substr(alphabet, (get_byte(b, i) % 32) + 1, 1);
    end loop;
    exit when not exists (select 1 from public.invites where code = c);
  end loop;
  insert into public.invites (code, note, created_by, email)
    values (c, left(trim(coalesce(p_note, '')), 80), auth.uid(),
            nullif(lower(trim(coalesce(p_email, ''))), ''));
  return c;
end;
$$;

-- Turn a code nobody has used yet off (sent to the wrong person, changed your mind)
-- — or back on, if that was a mis-tap.
drop function if exists public.admin_disable_invite(text);
create or replace function public.admin_set_invite(p_code text, p_on boolean)
returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.invites set disabled = not p_on
    where code = public.invite_norm(p_code) and used_at is null;
  return found;
end;
$$;

-- Switch one person's access off (p_on = false) or back on (p_on = true).
create or replace function public.admin_set_access(p_user uuid, p_on boolean)
returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.access
    set revoked_at = case when p_on then null else now() end
    where user_id = p_user;
  return found;
end;
$$;

-- Everything the admin screen shows, in one call: every code, and every person
-- with access. The only emails returned are the ones the admin typed onto a code;
-- account emails never leave the database here.
create or replace function public.admin_overview()
returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return json_build_object(
    'invites', coalesce((
      select json_agg(json_build_object(
        'code', i.code, 'note', i.note, 'created_at', i.created_at,
        'disabled', i.disabled, 'used_at', i.used_at, 'used_by_name', p.username,
        'email', i.email
      ) order by i.created_at desc)
      from public.invites i
      left join public.profiles p on p.id = i.used_by
    ), '[]'::json),
    'people', coalesce((
      select json_agg(json_build_object(
        'user_id', a.user_id, 'username', p.username, 'granted_at', a.granted_at,
        'via_code', a.via_code, 'note', i.note, 'revoked', a.revoked_at is not null,
        'is_admin', exists (select 1 from public.admins d where d.user_id = a.user_id)
      ) order by a.granted_at desc)
      from public.access a
      left join public.profiles p on p.id = a.user_id
      left join public.invites i on i.code = a.via_code
    ), '[]'::json)
  );
end;
$$;

-- Who may call what. Postgres lets everyone execute a new function by default, and
-- Supabase ALSO grants anon/authenticated explicitly through default privileges, so
-- revoking from `public` alone does not take it away from the signed-out role. Take
-- it from all three, then hand back exactly what each caller needs. (Every function
-- checks auth.uid() / is_admin() itself as well — this is the second lock.)
revoke all on function public.invite_norm(text) from public, anon, authenticated;
revoke all on function public.is_admin() from public, anon, authenticated;
revoke all on function public.my_access() from public, anon, authenticated;
revoke all on function public.invite_status(text, text) from public, anon, authenticated;
revoke all on function public.redeem_invite(text) from public, anon, authenticated;
revoke all on function public.admin_create_invite(text, text) from public, anon, authenticated;
revoke all on function public.admin_set_invite(text, boolean) from public, anon, authenticated;
revoke all on function public.admin_set_access(uuid, boolean) from public, anon, authenticated;
revoke all on function public.admin_overview() from public, anon, authenticated;

grant execute on function public.invite_norm(text) to anon, authenticated;
grant execute on function public.invite_status(text, text) to anon, authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.my_access() to authenticated;
grant execute on function public.redeem_invite(text) to authenticated;
grant execute on function public.admin_create_invite(text, text) to authenticated;
grant execute on function public.admin_set_invite(text, boolean) to authenticated;
grant execute on function public.admin_set_access(uuid, boolean) to authenticated;
grant execute on function public.admin_overview() to authenticated;

-- ---------------------------------------------------------------------------
-- STEP 2 — MAKE YOURSELF THE ADMIN (once).
-- Put YOUR Lingua username between the quotes, remove the two dashes at the start
-- of the line, and Run just that line. Kept commented out so re-running this file
-- never does it by accident.
-- ---------------------------------------------------------------------------
-- insert into public.admins (user_id) select id from public.profiles where username = 'YOUR_USERNAME' on conflict do nothing;
