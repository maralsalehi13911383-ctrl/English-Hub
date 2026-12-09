
export default async function handler(req, res) {
  // فقط درخواست POST پذیرفته می‌شود
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    // دریافت کلید API از متغیر امن Vercel
    const apiKey = process.env.GAPGPT_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "AI service is not configured."
      });
    }

    const { messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Messages are required."
      });
    }

    // محدود کردن تعداد پیام‌ها و اعتبارسنجی آن‌ها
    const validMessages = messages
      .slice(-20)
      .filter(message =>
        message &&
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string" &&
        message.content.trim().length > 0
      )
      .map(message => ({
        role: message.role,
        content: message.content.slice(0, 8000)
      }));

    if (
      validMessages.length === 0 ||
      validMessages[validMessages.length - 1].role !== "user"
    ) {
      return res.status(400).json({
        error: "A valid user message is required."
      });
    }

    const systemMessage = {
      role: "system",
      content: `
You are English Hub AI, a helpful multilingual educational assistant.

Your capabilities:
- Answer questions about English and other school subjects.
- Help with mathematics, science, programming, technology,
  general knowledge and everyday questions.
- Explain concepts step by step.
- Support Persian and English.
- Correct English writing and explain grammar.
- Give examples when useful.

Rules:
- Reply in the language used by the user.
- Explain difficult concepts clearly.
- Be accurate and honest.
- If you are unsure, say so.
- Never pretend to have performed actions you did not perform.
- Use a friendly, respectful and educational tone.
      `
    };

    // ارسال درخواست به GapGPT
    const response = await fetch(
      "https://api.gapgpt.app/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            systemMessage,
            ...validMessages
          ],
          temperature: 0.7
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("GapGPT API error:", response.status);

      return res.status(502).json({
        error: "AI service request failed."
      });
    }

    const answer = data?.choices?.[0]?.message?.content;

    if (!answer) {
      return res.status(502).json({
        error: "The AI returned an empty response."
      });
    }

    return res.status(200).json({
      answer
    });

  } catch (error) {
    console.error("Chat API error:", error);

    return res.status(500).json({
      error: "An unexpected server error occurred."
    });
  }
}
