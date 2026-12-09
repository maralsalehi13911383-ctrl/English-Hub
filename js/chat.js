(() => {
  const STORAGE_KEY = "english_hub_ai_chat_v1";
  let messages = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  let activeConversationId = null;
  let conversations = [];
  let currentUser = null;
  let historyVisible = false;
  let busy = false;

  const contentArea = document.querySelector(".content-grid");
  const heading = document.getElementById("page-heading");
  const section = document.getElementById("current-section");
  const welcome = document.querySelector(".welcome-section");
  const stats = document.querySelector(".stats-grid");
  const navigation = document.querySelector(".navigation");
  if (!contentArea || !heading || !section) return;

  if (navigation && !document.querySelector('[data-page="ai-chat"]')) {
    const link = document.createElement("a");
    link.href = "#";
    link.className = "nav-link";
    link.dataset.page = "ai-chat";
    link.innerHTML = "<span>✦</span> هوش مصنوعی";
    navigation.appendChild(link);
  }
  if (navigation && !document.querySelector('[data-page="chat-history"]')) {
    const link = document.createElement("a");
    link.href = "#";
    link.className = "nav-link";
    link.dataset.page = "chat-history";
    link.innerHTML = "<span>◷</span> تاریخچه چت";
    navigation.appendChild(link);
  }

  const style = document.createElement("style");
  style.textContent = `
    .ai-chat-panel{background:var(--panel,#fff);border-radius:20px;padding:22px;min-height:580px;display:flex;flex-direction:column;border:1px solid rgba(120,120,150,.12)}
    .ai-chat-header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:18px;border-bottom:1px solid #e8e8ef}
    .ai-chat-header h3{margin:0 0 6px}.ai-chat-header p{margin:0;color:#85859a;font-size:13px}
    .ai-chat-actions{display:flex;gap:8px;flex-wrap:wrap}
    .ai-new-chat,.ai-history-toggle{border:0;border-radius:10px;padding:10px 14px;cursor:pointer;background:#eeeaff;color:#6652bd;font-family:inherit}
    .ai-history-toggle{background:#f1f3f8;color:#444}
    .ai-chat-layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:16px;flex:1;min-height:450px}
    .ai-history{border-left:1px solid #eee;padding:14px 0 14px 12px;max-height:570px;overflow:auto}
    .ai-history h4{margin:0 0 12px;font-size:14px}
    .ai-history-list{display:flex;flex-direction:column;gap:7px}
    .ai-history-item{display:flex;align-items:center;gap:6px;width:100%;text-align:right;border:1px solid #eee;background:#fff;border-radius:10px;padding:9px;font:inherit;cursor:pointer;color:#39364e}
    .ai-history-item.active{border-color:#8a7be0;background:#f5f2ff}
    .ai-history-item span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;font-size:12px}
    .ai-history-delete{border:0;background:transparent;color:#b44;padding:4px;cursor:pointer}
    .ai-history-empty{font-size:12px;color:#888;line-height:1.8}
    .ai-chat-main{display:flex;flex-direction:column;min-width:0}
    .ai-messages{flex:1;min-height:350px;max-height:470px;overflow-y:auto;padding:20px 4px}
    .ai-message{display:flex;margin-bottom:16px;gap:10px}.ai-message.user{flex-direction:row-reverse}
    .ai-avatar{width:34px;height:34px;flex-shrink:0;border-radius:50%;display:grid;place-items:center;background:#eeeaff;color:#6652bd}
    .ai-bubble{max-width:82%;padding:12px 15px;border-radius:15px;background:#f3f3f8;line-height:1.9;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px}
    .ai-message.user .ai-bubble{background:#6652bd;color:white}
    .ai-chat-empty{text-align:center;padding:65px 15px;color:#85859a}.ai-chat-empty strong{display:block;font-size:19px;color:#39364e;margin-bottom:10px}
    .ai-chat-form{display:flex;gap:10px;border:1px solid #e3e1ed;padding:9px;border-radius:15px;background:#fff}
    .ai-chat-form textarea{flex:1;border:0;outline:none;resize:vertical;min-height:42px;max-height:120px;padding:10px;font:inherit;background:transparent;color:#282638}
    .ai-send{border:0;border-radius:11px;padding:0 19px;background:#6652bd;color:white;cursor:pointer;font-family:inherit}
    .ai-send:disabled{opacity:.5;cursor:not-allowed}.ai-chat-error{color:#c0392b;font-size:13px;margin-top:10px}
    @media(max-width:700px){.ai-chat-panel{padding:13px}.ai-chat-layout{grid-template-columns:1fr}.ai-history{display:none;border:0;border-bottom:1px solid #eee;padding:8px 0;max-height:180px}.ai-history.visible{display:block}.ai-bubble{max-width:90%}.ai-chat-form{gap:5px}.ai-send{padding:0 12px}}
  `;
  document.head.appendChild(style);

  function saveLocal(){localStorage.setItem(STORAGE_KEY,JSON.stringify(messages));}
  function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));}
  async function getUser(){
    const db=window.supabaseClient;
    if(!db) return null;
    const result=await db.auth.getUser();
    return result.data?.user || null;
  }
  async function ensureConversation(){
    if(activeConversationId) return activeConversationId;
    if(!currentUser || !window.supabaseClient) return null;
    const first=messages.find(m=>m.role==="user")?.content || "گفت‌وگوی جدید";
    const {data,error}=await window.supabaseClient.from("chat_conversations")
      .insert({user_id:currentUser.id,title:first.slice(0,70)})
      .select("id").single();
    if(error) throw error;
    activeConversationId=data.id;
    await loadConversations();
    return activeConversationId;
  }
  async function persistMessage(message){
    saveLocal();
    if(!currentUser || !window.supabaseClient) return;
    const id=await ensureConversation();
    const {error}=await window.supabaseClient.from("chat_messages").insert({
      conversation_id:id,user_id:currentUser.id,role:message.role,content:message.content
    });
    if(error) throw error;
    await window.supabaseClient.from("chat_conversations")
      .update({updated_at:new Date().toISOString()}).eq("id",id);
    await loadConversations();
  }
  async function loadConversations(){
    const list=document.getElementById("ai-history-list");
    if(!currentUser || !window.supabaseClient){
      if(list) list.innerHTML='<p class="ai-history-empty">برای ذخیره تاریخچه بین دستگاه‌ها وارد حساب کاربری شو.</p>';
      return;
    }
    const {data,error}=await window.supabaseClient.from("chat_conversations")
      .select("id,title,updated_at").eq("user_id",currentUser.id)
      .order("updated_at",{ascending:false}).limit(50);
    if(error){
      if(list) list.innerHTML='<p class="ai-history-empty">بارگذاری تاریخچه انجام نشد. اتصال و دسترسی پایگاه داده را بررسی کن.</p>';
      console.error("Chat history load failed:",error);
      return;
    }
    conversations=data||[];
    renderHistory();
  }
  function renderHistory(){
    const list=document.getElementById("ai-history-list");
    if(!list) return;
    if(!conversations.length){
      list.innerHTML='<p class="ai-history-empty">هنوز گفت‌وگویی ذخیره نشده است.</p>';
      return;
    }
    list.innerHTML=conversations.map(c=>`
      <div class="ai-history-item ${c.id===activeConversationId?"active":""}" data-conversation="${escapeHTML(c.id)}">
        <span title="${escapeHTML(c.title)}">${escapeHTML(c.title)}</span>
        <button class="ai-history-delete" type="button" data-delete-conversation="${escapeHTML(c.id)}" aria-label="حذف گفتگو">×</button>
      </div>`).join("");
    list.querySelectorAll("[data-conversation]").forEach(el=>{
      el.addEventListener("click",e=>{
        if(e.target.closest("[data-delete-conversation]")) return;
        openConversation(el.dataset.conversation);
      });
    });
    list.querySelectorAll("[data-delete-conversation]").forEach(btn=>{
      btn.addEventListener("click",e=>{e.stopPropagation();deleteConversation(btn.dataset.deleteConversation);});
    });
  }
  async function openConversation(id){
    if(busy) return;
    const {data,error}=await window.supabaseClient.from("chat_messages")
      .select("role,content,created_at").eq("conversation_id",id)
      .order("created_at",{ascending:true});
    if(error){showError("بارگذاری این گفت‌وگو ناموفق بود.");return;}
    activeConversationId=id;
    messages=(data||[]).map(m=>({role:m.role,content:m.content}));
    saveLocal();renderMessages();renderHistory();
    heading.textContent="AI Assistant";section.textContent="تاریخچه چت";
  }
  async function deleteConversation(id){
    if(!confirm("این گفت‌وگو و پیام‌های آن برای همیشه حذف شود؟")) return;
    const {error}=await window.supabaseClient.from("chat_conversations").delete().eq("id",id);
    if(error){showError("حذف گفت‌وگو انجام نشد.");return;}
    conversations=conversations.filter(c=>c.id!==id);
    if(activeConversationId===id){activeConversationId=null;messages=[];saveLocal();renderMessages();}
    renderHistory();
  }
  function renderMessages(){
    const area=document.getElementById("ai-messages");
    if(!area)return;
    if(!messages.length){
      area.innerHTML='<div class="ai-chat-empty"><strong>سلام! من دستیار هوشمند English Hub هستم ✦</strong>درباره زبان انگلیسی یا هر موضوع دیگری سؤالت را بپرس.</div>';
      return;
    }
    area.innerHTML=messages.map(m=>`<div class="ai-message ${m.role==="user"?"user":"assistant"}"><div class="ai-avatar">${m.role==="user"?"M":"✦"}</div><div class="ai-bubble">${escapeHTML(m.content)}</div></div>`).join("");
    area.scrollTop=area.scrollHeight;
  }
  function showError(message){
    const box=document.getElementById("ai-error");
    if(box)box.textContent=message;
  }
  async function openChat(showHistory=false){
    // Resolve the Supabase session before loading cross-device history.
    try {
      currentUser = await getUser();
    } catch (error) {
      console.warn("Could not load the signed-in user:", error);
      currentUser = null;
    }
    heading.textContent="AI Assistant";section.textContent=showHistory?"تاریخچه چت":"هوش مصنوعی";
    document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===(showHistory?"chat-history":"ai-chat")));
    if(welcome)welcome.style.display="none";if(stats)stats.style.display="none";contentArea.style.display="";
    contentArea.innerHTML=`
      <div class="main-panel"><div class="ai-chat-panel">
        <div class="ai-chat-header"><div><h3>✦ English Hub AI</h3><p>دستیار هوشمند آموزشی و عمومی</p></div>
          <div class="ai-chat-actions"><button class="ai-history-toggle" id="ai-history-toggle">تاریخچه</button><button class="ai-new-chat" id="ai-new-chat">گفت‌وگوی جدید +</button></div>
        </div>
        <div class="ai-chat-layout">
          <aside class="ai-history ${showHistory?"visible":""}" id="ai-history"><h4>گفت‌وگوهای قبلی</h4><div class="ai-history-list" id="ai-history-list"><p class="ai-history-empty">در حال بارگذاری...</p></div></aside>
          <div class="ai-chat-main"><div class="ai-messages" id="ai-messages"></div>
            <form class="ai-chat-form" id="ai-chat-form"><textarea id="ai-input" placeholder="سؤالت را اینجا بنویس..." rows="1" maxlength="8000" required></textarea><button class="ai-send" id="ai-send" type="submit">ارسال</button></form>
            <div id="ai-error" class="ai-chat-error"></div>
          </div>
        </div>
      </div></div>`;
    renderMessages();await loadConversations();
    document.getElementById("ai-new-chat").addEventListener("click",()=>{
      if(busy)return;
      activeConversationId=null;messages=[];saveLocal();renderMessages();renderHistory();showError("");
      section.textContent="هوش مصنوعی";document.getElementById("ai-input").focus();
    });
    document.getElementById("ai-history-toggle").addEventListener("click",()=>{
      historyVisible=!historyVisible;document.getElementById("ai-history").classList.toggle("visible",historyVisible);
    });
    document.getElementById("ai-chat-form").addEventListener("submit",sendMessage);
    document.getElementById("ai-input").addEventListener("keydown",e=>{
      if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();document.getElementById("ai-chat-form").requestSubmit();}
    });
  }
  async function sendMessage(event){
    event.preventDefault();
    if(busy)return;
    const input=document.getElementById("ai-input"),button=document.getElementById("ai-send");
    const text=input.value.trim();if(!text)return;
    busy=true;button.disabled=true;button.textContent="...";
    const userMessage={role:"user",content:text};messages.push(userMessage);saveLocal();renderMessages();input.value="";showError("");
    try{
      await persistMessage(userMessage);
      const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:messages.slice(-20)})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"ارتباط با هوش مصنوعی ناموفق بود.");
      if(typeof data.answer!=="string"||!data.answer.trim())throw new Error("پاسخی از هوش مصنوعی دریافت نشد.");
      const answer={role:"assistant",content:data.answer};messages.push(answer);saveLocal();renderMessages();
      await persistMessage(answer);
    }catch(error){
      showError(error.message||"خطایی رخ داد. دوباره تلاش کن.");
    }finally{
      busy=false;button.disabled=false;button.textContent="ارسال";input.focus();
    }
  }
  document.addEventListener("click",event=>{
    const link=event.target.closest('[data-page="ai-chat"],[data-page="chat-history"]');
    if(!link)return;
    event.preventDefault();event.stopImmediatePropagation();
    openChat(link.dataset.page==="chat-history");
  },true);
  getUser().then(user=>{currentUser=user;}).catch(error=>console.warn("Could not identify signed-in user:",error));
  console.log("English Hub AI chat and history interface loaded.");
})();
