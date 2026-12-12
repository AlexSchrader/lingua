// "Why" notes for Japanese lessons — the rule behind a lesson, in 1–3 sentences,
// plus one memorable example. Keyed by LESSON id. Shown to the learner right after
// they miss an item from that lesson. Pure data: edit freely, no app code changes.
//
// Shape (checked by validateWhyNotes in src/data/contract.js):
//   "<lesson id>": {
//     rule:    "1–3 plain English sentences, at most 450 characters",
//     example: { text: "one line in the target language", en: "what it means / why it shows the rule" },
//   }
// The example may only use words taught by the end of that lesson (CONTENT.md) —
// except in a lesson ABOUT sounds or spelling (e.g. fr-u1l3), which may reuse its
// own items' example words, as its cards already do.
// NOT machine-checked: validateWhyNotes checks shape and length only. Check each
// example's words by hand with `npm run taught -- <lang>` before committing.
// A lesson with no note simply shows none.
export const JA_WHY = {
  "ja-u20l1": {
    rule: "Japanese puts the verb last, so it needs a tag to show which word the action lands on. を is that tag: the word right before を is the thing being opened, used, made or switched on. It's written を but said \"o\".",
    example: { text: "まどをあけます。", en: "I open the window — まど is what gets opened." },
  },
  "ja-u138l3": {
    rule: "Japanese marks which way a kindness travels. てあげます sends a favour out from you, てくれます brings one in to you, and てもらいます tells the same event with you as the one who received it. Leave it off and a kind act sounds as if nobody was helped.",
    example: { text: "しんせつなひとがおしえてくれました。", en: "A kind person explained it to me — and I'm grateful." },
  },
};
