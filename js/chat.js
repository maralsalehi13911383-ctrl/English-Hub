
(() => {
  const STORAGE_KEY = "english_hub_ai_chat_v1";

  let messages = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
  );

  const content = document.querySelector(".content-grid");
  const heading = document.getElementById("page-heading");
  const section = document.getElementById("current-section");
  const welcome = document.querySelector(".welcome-section");
  const stats = document.querySelector(".stats-grid");

  if (!content || !heading || !section) return;

  // Add AI Chat to the sidebar
  const navigation = document.querySelector(".navigation");

  if (navigation && !document.querySelector('[data-page="ai-chat"]')) {
    const link = document.createElement("a");
    link.href = "#";
    link.className = "nav-link";
    link.dataset.page = "ai-chat";
    link.innerHTML = "<span>✦</span> هوش مصنوعی";
    navigation.appendChild(link);
  }

  // Chat styles
  const style = document.createElement("style");

  style.textContent = `
    .ai-chat-panel {
      background: var(--panel, #fff);
      border-radius: 20px;
      padding: 22px;
      min-height: 580px;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(120,120,150,.12);
    }

    .ai-chat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding-bottom: 18px;
      border-bottom: 1px solid #e8e8ef;
    }

    .ai-chat-header h3 {
      margin: 0 0 6px;
    }

    .ai-chat-header p {
      margin: 0;
      color: #85859a;
      font-size: 13px;
    }

    .ai-new-chat {
      border: 0;
      border-radius: 10px;
      padding: 10px 14px;
      cursor: pointer;
      background: #eeeaff;
      color: #6652bd;
      font-family: inherit;
    }

    .ai-messages {
      flex: 1;
      min-height: 350px;
      max-height: 470px;
      overflow-y: auto;
      padding: 20px 4px;
    }

    .ai-message {
      display: flex;
      margin-bottom: 16px;
      gap: 10px;
    }

    .ai-message.user {
      flex-direction: row-reverse;
    }

    .ai-avatar {
      width: 34px;
      height: 34px;
      flex-shrink: 0;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: #eeeaff;
      color: #6652bd;
    }

    .ai-bubble {
      max-width: 82%;
      padding: 12px 15px;
      border-radius: 15px;
      background: #f3f3f8;
      line-height: 1.9;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      font-size: 14px;
    }

    .ai-message.user .ai-bubble {
      background: #6652bd;
      color: white;
    }

    .ai-chat-empty {
      text-align: center;
      padding: 65px 15px;
      color: #85859a;
    }

    .ai-chat-empty strong {
      display: block;
      font-size: 19px;
      color: #39364e;
      margin-bottom: 10px;
    }

    .ai-chat-form {
      display: flex;
      gap: 10px;
      border: 1px solid #e3e1ed;
      padding: 9px;
      border-radius: 15px;
      background: #fff;
    }

    .ai-chat-form textarea {
      flex: 1;
      border: 0;
      outline: none;
      resize: none;
      min-height: 42px;
      max-height: 120px;
      padding: 10px;
      font: inherit;
      background: transparent;
      color: #282638;
    }

    .ai-send {
      border: 0;
      border-radius: 11px;
      padding: 0 19px;
      background: #6652bd;
      color: white;
      cursor: pointer;
      font-family: inherit;
    }

    .ai-send:disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    .ai-chat-error {
      color: #c0392b;
      font-size: 13px;
      margin-top: 10px;
    }

    @media(max-width:600px) {
      .ai-chat-panel { padding: 13px; }
      .ai-bubble { max-width: 90%; }
      .ai-chat-form { gap: 5px; }
      .ai-send { padding: 0 12px; }
    }
  `;

  document.head.appendChild(style);

  function saveMessages() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages)
    );
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function renderMessages() {
    const area = document.getElementById("ai-messages");

    if (!area) return;

    if (messages.length === 0) {
      area.innerHTML = `
        <div class="ai-chat-empty">
          <strong>سلام! من دستیار هوشمند English Hub هستم ✦</strong>
          درباره زبان انگلیسی، ریاضی، علوم، برنامه‌نویسی
          یا هر موضوع دیگری سؤالت را بپرس.
        </div>
      `;
      return;
    }

    area.innerHTML = messages.map(message => `
      <div class="ai-message ${message.role === "user" ? "user" : "assistant"}">
        <div class="ai-avatar">
          ${message.role === "user" ? "M" : "✦"}
        </div>
        <div class="ai-bubble">${escapeHTML(message.content)}</div>
      </div>
    `).join("");

    area.scrollTop = area.scrollHeight;
  }

  function openChat() {
    heading.textContent = "AI Assistant";
    section.textContent = "هوش مصنوعی";

    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.page === "ai-chat"
      );
    });

    welcome.style.display = "none";
    stats.style.display = "none";
    content.style.display = "";

    content.innerHTML = `
      <div class="main-panel">
        <div class="ai-chat-panel">
          <div class="ai-chat-header">
            <div>
              <h3>✦ English Hub AI</h3>
              <p>دستیار هوشمند آموزشی و عمومی</p>
            </div>

            <button class="ai-new-chat" id="ai-new-chat">
              گفت‌وگوی جدید +
            </button>
          </div>

          <div class="ai-messages" id="ai-messages"></div>

          <form class="ai-chat-form" id="ai-chat-form">
            <textarea
              id="ai-input"
              placeholder="سؤالت را اینجا بنویس..."
              rows="1"
              maxlength="8000"
              required
            ></textarea>

            <button class="ai-send" id="ai-send" type="submit">
              ارسال
            </button>
          </form>

          <div id="ai-error" class="ai-chat-error"></div>
        </div>
      </div>
    `;

    renderMessages();

    document.getElementById("ai-new-chat")
      .addEventListener("click", () => {
        if (messages.length && !confirm("گفت‌وگوی فعلی پاک شود؟")) {
          return;
        }

        messages = [];
        saveMessages();
        renderMessages();
        document.getElementById("ai-error").textContent = "";
      });

    document.getElementById("ai-chat-form")
      .addEventListener("submit", sendMessage);

    document.getElementById("ai-input")
      .addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          document.getElementById("ai-chat-form")
            .requestSubmit();
        }
      });
  }

  async function sendMessage(event) {
    event.preventDefault();

    const input = document.getElementById("ai-input");
    const button = document.getElementById("ai-send");
    const errorBox = document.getElementById("ai-error");

    const text = input.value.trim();

    if (!text || button.disabled) return;

    messages.push({
      role: "user",
      content: text
    });

    saveMessages();
    renderMessages();

    input.value = "";
    button.disabled = true;
    button.textContent = "...";
    errorBox.textContent = "";

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: messages.slice(-20)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "ارتباط با هوش مصنوعی ناموفق بود."
        );
      }

      if (typeof data.answer !== "string" || !data.answer.trim()) {
        throw new Error("پاسخی از هوش مصنوعی دریافت نشد.");
      }

      messages.push({
        role: "assistant",
        content: data.answer
      });

      saveMessages();
      renderMessages();

    } catch (error) {
      errorBox.textContent =
        error.message || "خطایی رخ داد. دوباره تلاش کن.";
    } finally {
      button.disabled = false;
      button.textContent = "ارسال";
      input.focus();
    }
  }

  // Handle AI Chat navigation before the main app handler.
  document.addEventListener("click", event => {
    const link = event.target.closest('[data-page="ai-chat"]');

    if (!link) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    openChat();
  }, true);

  console.log("English Hub AI Chat interface loaded.");
})();
