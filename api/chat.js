export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const apiKey = process.env.GAPGPT_API_KEY;
    if (!apiKey) return res.status(500).json({ error: "AI service is not configured." });

    const body = req.body || {};
    const { messages, task, text, level, topic, writingType, prompt } = body;
    const supportedTasks = ["writing_review", "speaking_review", "answer_review"];
    const isReview = supportedTasks.includes(task);
    let validMessages;

    if (isReview) {
      if (typeof text !== "string" || !text.trim()) return res.status(400).json({ error: "Text to review is required." });
      validMessages = [{ role: "user", content: text.trim().slice(0, 12000) }];
    } else {
      if (!Array.isArray(messages) || messages.length === 0) return res.status(400).json({ error: "Messages are required." });
      validMessages = messages.slice(-20)
        .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string" && m.content.trim())
        .map(m => ({ role: m.role, content: m.content.slice(0, 8000) }));
      if (!validMessages.length || validMessages[validMessages.length - 1].role !== "user") {
        return res.status(400).json({ error: "A valid user message is required." });
      }
    }

    let systemContent = "You are English Hub AI, a careful multilingual educational assistant. " +
      "Reply in the language used by the user. Explain clearly and accurately. " +
      "You may answer English-learning questions and general educational questions. " +
      "Never claim to have checked audio, speech, or external sources when you have not. " +
      "Use a supportive, respectful, age-appropriate teaching tone.";

    if (isReview) {
      systemContent += "\n\nYou are acting as a professional English teacher and writing examiner. " +
        "The learner's estimated CEFR level is " + String(level || "unknown") + ". " +
        "Task: " + task + ". Topic: " + String(topic || prompt || "Not specified").slice(0, 500) +
        ". Writing type: " + String(writingType || "free response").slice(0, 50) + ".\n" +
        "Review the learner's ENTIRE response. Do not ignore small mistakes. Check grammar and verb tense; " +
        "subject-verb agreement; articles; prepositions; word order; spelling; punctuation; capitalization; " +
        "vocabulary choice; collocations; natural phrasing; sentence structure; clarity; coherence; and task relevance. " +
        "For speaking practice, comment on vocabulary and natural expression, but do not pretend to hear pronunciation: " +
        "the response is text.\n\n" +
        "Respond in Persian, preserving English examples. Use these headings:\n" +
        "۱) ارزیابی کلی: short constructive summary.\n" +
        "۲) نسخه اصلاح‌شده کامل: rewrite the entire text correctly, preserving intended meaning and approximate level.\n" +
        "۳) بررسی تک‌تک اشتباه‌ها: list each actual error as عبارت خود زبان‌آموز → شکل درست → دلیل فارسی. " +
        "Do not invent errors. If a category has no clear error, say so.\n" +
        "۴) پیشنهاد طبیعی‌تر: optional more natural version if useful.\n" +
        "۵) نکته آموزشی: 2-4 short personalized points based on repeated mistakes.\n" +
        "۶) سطح تقریبی این نوشته: estimate only this writing sample, not the learner's overall CEFR level; explain briefly.\n" +
        "Be precise. Do not praise incorrect sentences as correct. Do not rewrite into an advanced style that changes meaning. " +
        "If the text is already correct, say so and keep stylistic improvements separate.";
    }

    const response = await fetch("https://api.gapgpt.app/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: systemContent }, ...validMessages],
        temperature: isReview ? 0.2 : 0.6
      })
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("GapGPT API error:", response.status);
      return res.status(502).json({ error: "AI service request failed." });
    }
    const answer = data?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) return res.status(502).json({ error: "The AI returned an empty response." });
    return res.status(200).json({ answer });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({ error: "An unexpected server error occurred." });
  }
}