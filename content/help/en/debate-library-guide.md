## The short version

The debate library does three things: helps you find a debate, read it from beginning to end, and see how it works with Chinese and English side by side. That is why the library page keeps only a title, one line of description and the entrances. The choices behind the collection, the editing and the translation live here.

## What each page does

### Study workbench `/en/study`

The front door to the study section. Debate, IELTS writing, TEM-8 and the other collections start here. If you are just looking around, start on this page; if you already know you want a debate, go straight to the library.

### Debate library `/en/study/debate`

The catalogue of every transcript. Filter by series, speaker or year, or search by title, motion or tournament.

The three badges mean different things:

- **Full debate**: both sides are present, from the opening speeches through to the closings, in their actual running order, with a full recording that can be checked.
- **Excerpt**: one speaker's complete speech, kept for close reading of an argument or a closing. It does not pretend to be the whole debate.
- **Thematic reconstruction**: either a both-sides reconstruction when no confirmed full recording exists, or a single-speaker study edit based on a public recording. The page says plainly that it is not a live transcript or verbatim record.

The year, tournament, side and duration under each title are the four things worth checking before you choose.

### Classic motions, full debates `/en/study/debate/classics`

Four classic motions: human nature, beauty, money as the root of evil, and whether material sufficiency is necessary for morality.

The speeches here are **complete demonstration rewrites for the classic format**, not verbatim records of historical tournaments, and they do not represent the views of the original teams. They are useful for seeing how a complete debate is built; they are not a source for quoting a particular team in a particular year.

### Single-debate page `/en/study/debate/{slug}`

The reading interface for one debate. The top carries the motion, tournament, sides, speakers and video link; the body runs stage by stage, with bilingual, Chinese-only and English-only modes.

Four reading aids sit alongside the text:

- **Word lookup**: select any word in the English text to see its UK and US phonetics and meanings; sign in to save it to your vocabulary. With your own model configured, lookup also gives two contextual meanings and an English definition. Without a model, the built-in 20,000-word basic dictionary supplies common Chinese meanings and both phonetics, but it does not read the current sentence; only words outside that list ask you to configure a model.
- **Bring your own model**: word lookup uses the API key you enter in **Model settings** (DeepSeek, OpenAI, Moonshot, Zhipu, SiliconFlow, OpenRouter, or any OpenAI-compatible endpoint). A custom endpoint must be public HTTPS; private, local, and cloud-metadata addresses are rejected. The key stays in this browser, is never written to the site database, and does not spend the site owner’s DeepSeek quota. Pathfinder editorial notes, the daily English lesson and admin IELTS generation are triggered by an admin or a scheduled job and do not read the browser key.
- **Timecodes**: the timecode at the start of a section jumps back to that moment in the source video, so you can check tone and audience reaction.
- **Lines and notes**: the quoted lines are continuous passages from the transcript, and the notes explain allusions, terms and difficult phrasing.

Previous/next links follow the chronological order, which makes it easy to read through one speaker or one period.

## Where the text comes from

The original problem was concrete: good debates sit inside videos tens of minutes long. Finding one line means dragging a progress bar, and there is no text to compare with English. This library turns public recordings and tournament records into searchable, quotable, comparable text.

Only debates that can be checked against a public video or tournament record are included, with priority given to New Guobian, I Can I BB and Chinese-language debate tournaments. Entries without a reliable full recording are no longer labelled “full debate”; they are downgraded to “thematic reconstruction” with their sources stated. If a famous moment has no reliable source, it is left out rather than filled in from imagination.

## What “full debate” actually means

A New Guobian 4v4 debate has seven fixed stages: affirmative first speech, negative first speech, affirmative second-speaker cross-examination, negative second-speaker cross-examination, free debate, negative fourth-speaker closing, affirmative fourth-speaker closing.

Philosophy debates, 1v1s, exhibition debates and I Can I BB do not use the 4v4 format. Their seven stages follow the real show or tournament flow, labelled “opening, cross-examination, free debate, closing” rather than pretending to be a 4v4.

So “full” means **both sides and every stage of one debate are present**. It does not mean stitching famous lines from different debates into one.

## Why it is not verbatim

Live speech is full of repetition, crosstalk, filler and restarted sentences. Transcribing all of it buries the argument; rewriting all of it loses the speaker's words and rhythm.

The current method keeps the outline, the order of the argument and the key images; removes repetition and crosstalk; and smooths obvious spoken fragments into readable sentences. Every transcript says this in its source note. It is a **complete formatted transcript**, not a verbatim record or an official tournament document.

The English is translated for sense, preserving the argument and tone rather than following the Chinese word by word. Unclear Chinese is omitted, not replaced with a new idea.

## If something is wrong

If you find a wrong episode, speaker, side, video link or an obvious mishearing, use the feedback page, choose “question” and quote the passage. Confirmed errors are corrected; where the source is uncertain, it is marked for checking rather than given a confident invented answer.

[Send feedback](/en/feedback?type=question)
