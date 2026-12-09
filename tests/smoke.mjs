import fs from "node:fs";
import assert from "node:assert/strict";

const read = (p) => fs.readFileSync(p, "utf8");
const html = read("index.html");
const learning = read("js/learning.js");
const chat = read("js/chat.js");
const auth = read("js/auth.js");
const app = read("js/app.js");
const schema = read("supabase/migrations/001_core_learning_schema.sql");
const api = read("api/chat.js");
const bootstrap = read("js/bootstrap.js");

assert.ok(html.includes("js/bootstrap.js"), "index.html must load the app bootstrap");
for (const src of ["js/supabase.js", "js/auth.js", "js/app.js", "js/chat.js", "js/learning.js"]) {
  assert.ok(bootstrap.includes(src), `bootstrap.js must load ${src}`);
}
assert.ok(bootstrap.includes("unpkg.com") && bootstrap.includes("cdn.jsdelivr.net"), "Supabase CDN fallback must be configured");
for (const route of ["grammar", "vocabulary", "reading", "listening", "pronunciation", "writing", "speaking", "tests", "placement", "progress", "profile"]) {
  assert.ok(learning.includes("p===\"" + route + "\"") || learning.includes("p===\x27" + route + "\x27") || learning.includes("p === \x27" + route + "\x27"), "learning route missing: " + route);
}
assert.ok(learning.includes("window.openPage=function"), "learning.js must provide the page router");
assert.ok(app.includes("window.openPage(link.dataset.page)"), "sidebar navigation must call the overridable router");
assert.ok(app.includes("window.openPage(button.dataset.open)"), "dashboard cards must call the overridable router");
assert.ok(app.includes('auth.signInWithOAuth') || app.includes('signInWithOAuth({'), "Google OAuth button handler must be wired in app.js");
for (const table of ["profiles", "chat_conversations", "chat_messages", "lesson_completions", "quiz_attempts"]) {
  assert.ok(schema.includes(`public.${table}`), `Supabase schema missing table: ${table}`);
}
for (const table of ["chat_conversations", "chat_messages"]) {
  assert.ok(chat.includes(table), `chat history must use ${table}`);
}
assert.ok(chat.includes('dataset.page = "chat-history"'), "chat history navigation must be registered");
assert.ok(auth.includes("signInWithPassword"), "email/password login handler must exist");
assert.ok(api.includes("process.env.GAPGPT_API_KEY"), "AI API key must be read from server environment");
assert.ok(api.includes("https://api.gapgpt.app/v1/chat/completions"), "GapGPT endpoint must be configured");
console.log("English Hub static smoke checks passed.");

assert.ok(learning.includes("const grammar=["), "CEFR grammar curriculum must be present");
assert.ok(learning.includes("const words={"), "CEFR vocabulary banks must be present");
assert.ok(learning.includes("speechSynthesis") && learning.includes("synth.speak"), "Audio playback must use browser speech synthesis");
assert.ok(learning.includes("voiceschanged"), "Audio playback must wait for device voices when needed");
for (const word of ["hello", "experience", "confidence", "assess", "subsequent", "pervasive"]) assert.ok(learning.includes('["' + word + '"'), "Expanded CEFR vocabulary missing: " + word);
assert.ok(html.includes('data-page="pronunciation"'), "Pronunciation section must be in the sidebar");
assert.ok(learning.includes("const placement=["), "Placement assessment must be present");
assert.ok(api.includes("writing_review") && api.includes("speaking_review"), "AI writing and speaking review must be supported");
