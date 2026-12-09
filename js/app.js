
const pageInfo = {
  dashboard: {
    title: "داشبورد (Dashboard)",
    description: "مسیر یادگیری زبان انگلیسی تو از اینجا شروع می‌شود.",
    icon: "⌂"
  },
  speaking: {
    title: "مکالمه (Speaking)",
    description: "مکالمه انگلیسی را تمرین کن و روان‌تر صحبت کن.",
    icon: "◉"
  },
  grammar: {
    title: "گرامر (Grammar)",
    description: "گرامر انگلیسی را مرحله‌به‌مرحله یاد بگیر.",
    icon: "▤"
  },
  vocabulary: {
    title: "واژگان (Vocabulary)",
    description: "واژه‌های جدید یاد بگیر و دایره لغاتت را گسترش بده.",
    icon: "✧"
  },
  reading: {
    title: "درک مطلب (Reading)",
    description: "مهارت خواندن و درک متون انگلیسی را تقویت کن.",
    icon: "▥"
  },
  listening: {
    title: "شنیداری (Listening)",
    description: "مهارت شنیدن زبان انگلیسی را تمرین کن.",
    icon: "♫"
  },
  pronunciation: {
    title: "تلفظ (Pronunciation)",
    description: "صداهای انگلیسی، تکیه و تلفظ واژه‌ها را تمرین کن.",
    icon: "🔊"
  },
  writing: {
    title: "نوشتن (Writing)",
    description: "مهارت نوشتن انگلیسی خودت را تقویت کن.",
    icon: "✎"
  },
  tests: {
    title: "آزمون‌ها (Tests)",
    description: "دانشت را با آزمون‌های انگلیسی ارزیابی کن.",
    icon: "▣"
  },
  progress: {
    title: "پیشرفت من (My Progress)",
    description: "روند پیشرفت یادگیری خودت را دنبال کن.",
    icon: "◷"
  },
  profile: {
    title: "پروفایل من (My Profile)",
    description: "اطلاعات حساب و فضای یادگیری خودت را مدیریت کن.",
    icon: "◎"
  },
  placement: {
    title: "آزمون تعیین سطح (Placement Test)",
    description: "سطح زبان انگلیسی خودت را از A1 تا C2 پیدا کن.",
    icon: "✦"
  }
};

const heading = document.getElementById("page-heading");
const section = document.getElementById("current-section");
const welcome = document.querySelector(".welcome-section");
const stats = document.querySelector(".stats-grid");
const content = document.querySelector(".content-grid");
const app = document.querySelector(".app");

const dashboardContent = content.innerHTML;

let currentUser = null;

const authStyles = document.createElement("style");

authStyles.textContent = `
  .auth-screen {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 25px;
    background: #171a35;
    font-family: Vazirmatn, sans-serif;
  }

  .auth-box {
    width: 100%;
    max-width: 440px;
    padding: 35px;
    border-radius: 22px;
    background: #fff;
    color: #242542;
    box-shadow: 0 20px 60px rgba(0,0,0,.2);
  }

  .auth-brand {
    text-align: center;
    font-size: 27px;
    font-weight: 800;
    margin-bottom: 12px;
    color: #6259d9;
    font-family: "DM Sans", sans-serif;
  }

  .auth-box h2 {
    text-align: center;
    margin: 15px 0;
  }

  .auth-description {
    text-align: center;
    color: #777;
    font-size: 14px;
    margin-bottom: 25px;
  }

  .auth-form label {
    display: block;
    margin: 13px 0 6px;
    font-size: 14px;
    font-weight: 600;
  }

  .auth-form input {
    width: 100%;
    padding: 13px;
    border: 1px solid #ddd;
    border-radius: 10px;
    font-family: inherit;
    outline: none;
    box-sizing: border-box;
  }

  .auth-form input:focus {
    border-color: #6259d9;
  }

  .auth-submit {
    width: 100%;
    padding: 13px;
    margin-top: 22px;
    border: 0;
    border-radius: 10px;
    background: #6259d9;
    color: white;
    font-family: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .auth-submit:disabled {
    opacity: .6;
    cursor: wait;
  }

  .auth-switch {
    margin-top: 20px;
    text-align: center;
    font-size: 14px;
  }

  .auth-switch button {
    border: 0;
    background: none;
    color: #6259d9;
    font-family: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .auth-message {
    margin-top: 15px;
    font-size: 13px;
    text-align: center;
    line-height: 1.8;
  }

  .auth-error {
    color: #d34b4b;
  }

  .auth-success {
    color: #238653;
  }

  .auth-logout {
    border: 0;
    background: #fff0ef;
    color: #d45d55;
    padding: 8px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-family: inherit;
    margin-right: 10px;
  }
.auth-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0;
  color: #888;
  font-size: 13px;
}

.auth-divider::before,
.auth-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #e5e5e5;
}

.google-login {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background: white;
  color: #333;
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.google-login:hover {
  background: #f7f7f7;
}

.google-login:disabled {
  opacity: .6;
  cursor: wait;
}
  @media(max-width: 500px) {
    .auth-box {
      padding: 25px 20px;
    }
  }
`;

document.head.appendChild(authStyles);

// Create the login and registration screen.
const authScreen = document.createElement("section");

authScreen.className = "auth-screen";

authScreen.innerHTML = `
  <div class="auth-box">
    <div class="auth-brand">English Hub</div>
    <h2 id="auth-title">ورود به حساب کاربری</h2>
    <p class="auth-description" id="auth-description">
      به فضای یادگیری زبان انگلیسی خوش آمدی.
    </p>

    <form class="auth-form" id="auth-form">
      <div id="name-field" hidden>
        <label for="auth-name">نام و نام خانوادگی</label>
        <input id="auth-name" type="text"
          autocomplete="name" maxlength="80">
      </div>

      <label for="auth-email">ایمیل</label>
      <input id="auth-email" type="email"
        autocomplete="email" required>

      <label for="auth-password">رمز عبور</label>
      <input id="auth-password" type="password"
        autocomplete="current-password"
        minlength="8" required>

      <button class="auth-submit" id="auth-submit" type="submit">
        ورود
      </button>
    </form>

    <div class="auth-divider">یا</div>

    <button class="google-login" id="google-login-button" type="button">
      <span style="font-size: 19px; font-weight: bold; color: #4285F4;">G</span>
      ورود با حساب Google
    </button>

    <div class="auth-message" id="auth-message" aria-live="polite"></div>

    <div class="auth-switch">
      <span id="auth-switch-text">حساب کاربری نداری؟</span>
      <button type="button" id="auth-switch-button">
        ثبت‌نام کن
      </button>
    </div>
  </div>
`;

document.body.insertBefore(authScreen, document.body.firstChild);

let authMode = "login";

const authForm = document.getElementById("auth-form");
const authTitle = document.getElementById("auth-title");
const authDescription = document.getElementById("auth-description");
const authSubmit = document.getElementById("auth-submit");
const authMessage = document.getElementById("auth-message");
const authName = document.getElementById("auth-name");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const googleLoginButton = document.getElementById("google-login-button");

googleLoginButton.addEventListener("click", async () => {
  try {
    if (!window.supabaseClient) {
      throw new Error("اتصال Supabase برقرار نیست. بارگذاری کتابخانه ناموفق بوده است.");
    }
    googleLoginButton.disabled = true;
    showMessage("در حال انتقال به صفحه ورود گوگل...", "success");

    const { error } = await window.supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin
      }
    });

    if (error) {
      throw error;
    }

  } catch (error) {
    showMessage(error.message || "ورود با گوگل انجام نشد.");
    googleLoginButton.disabled = false;
  }
});
const nameField = document.getElementById("name-field");
const switchText = document.getElementById("auth-switch-text");
const switchButton = document.getElementById("auth-switch-button");

function showMessage(message, type = "error") {
  authMessage.textContent = message;
  authMessage.className =
    "auth-message " +
    (type === "success" ? "auth-success" : "auth-error");
}

function setAuthMode(mode) {
  authMode = mode;
  authForm.reset();
  showMessage("");

  const isRegister = mode === "register";

  authTitle.textContent = isRegister
    ? "ساخت حساب کاربری"
    : "ورود به حساب کاربری";

  authDescription.textContent = isRegister
    ? "برای شروع یادگیری، حساب خودت را بساز."
    : "به فضای یادگیری زبان انگلیسی خوش آمدی.";

  authSubmit.textContent = isRegister
    ? "ثبت‌نام"
    : "ورود";

  nameField.hidden = !isRegister;
  authName.required = isRegister;

  authPassword.autocomplete = isRegister
    ? "new-password"
    : "current-password";

  switchText.textContent = isRegister
    ? "قبلاً حساب ساخته‌ای؟"
    : "حساب کاربری نداری؟";

  switchButton.textContent = isRegister
    ? "وارد شو"
    : "ثبت‌نام کن";
}

switchButton.addEventListener("click", () => {
  setAuthMode(authMode === "login" ? "register" : "login");
});

authForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (!window.supabaseClient) {
    showMessage("اتصال پایگاه داده برقرار نیست. لطفاً چند لحظه بعد صفحه را تازه‌سازی کن.");
    return;
  }
  authSubmit.disabled = true;
  showMessage("");

  try {
    const email = authEmail.value.trim();
    const password = authPassword.value;

    if (authMode === "register") {
      const fullName = authName.value.trim();

      if (!fullName) {
        throw new Error("لطفاً نام خود را وارد کن.");
      }

      await signUp(email, password, fullName);

      showMessage(
        "ثبت‌نام انجام شد. اگر تأیید ایمیل فعال باشد، ایمیلت را بررسی کن.",
        "success"
      );

      setAuthMode("login");
      showMessage(
        "حساب ساخته شد. در صورت نیاز ابتدا ایمیلت را تأیید کن، سپس وارد شو.",
        "success"
      );

    } else {
      await signIn(email, password);
      await initializeApp();
    }

  } catch (error) {
    showMessage(error.message || "مشکلی رخ داد. دوباره تلاش کن.");
  } finally {
    authSubmit.disabled = false;
  }
});

// Display the authenticated application.
async function initializeApp() {
  currentUser = await getCurrentUser();

  if (!currentUser) {
    showAuthScreen();
    return;
  }

  authScreen.style.display = "none";
  app.style.display = "";

  const profileName =
    currentUser.user_metadata?.full_name ||
    currentUser.email ||
    "زبان‌آموز";

  const profile = document.querySelector(".profile-mini strong");
  const avatar = document.querySelector(".profile-mini .avatar");

  if (profile) profile.textContent = profileName;
  if (avatar) avatar.textContent = profileName.charAt(0).toUpperCase();

  addLogoutButton();
}

function showAuthScreen() {
  app.style.display = "none";
  authScreen.style.display = "flex";
  setAuthMode("login");
}

function addLogoutButton() {
  if (document.getElementById("auth-logout-button")) return;

  const profileMini = document.querySelector(".profile-mini");

  if (!profileMini) return;

  const logoutButton = document.createElement("button");

  logoutButton.id = "auth-logout-button";
  logoutButton.className = "auth-logout";
  logoutButton.type = "button";
  logoutButton.textContent = "خروج";

  logoutButton.addEventListener("click", async () => {
    try {
      await signOut();
      currentUser = null;
      showAuthScreen();
    } catch (error) {
      alert(error.message || "خروج انجام نشد.");
    }
  });

  profileMini.appendChild(logoutButton);
}

// Navigate between learning sections.
// Retry the learning bundle if the first page-load attempt did not initialize it.
let learningLoadPromise = null;
function loadLearningPage(pageName) {
  if (learningLoadPromise) {
    return learningLoadPromise.then(() => {
      if (typeof window.__englishHubLearningOpenPage === "function") {
        return window.__englishHubLearningOpenPage(pageName);
      }
      throw new Error("Learning module did not expose its router.");
    });
  }
  learningLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/js/learning.js?v=20261210-06-" + Date.now();
    script.async = true;
    script.onload = () => {
      if (typeof window.__englishHubLearningOpenPage === "function") resolve();
      else reject(new Error("فایل آموزش بارگذاری شد، اما راه‌انداز بخش‌ها فعال نشد."));
    };
    script.onerror = () => reject(new Error("بارگذاری فایل آموزش ناموفق بود. مسیر /js/learning.js را بررسی کن."));
    document.head.appendChild(script);
  }).catch(error => {
    learningLoadPromise = null;
    const main = document.querySelector(".content-grid");
    if (main) main.innerHTML = '<section class="main-panel"><h2>خطا در بارگذاری آموزش (Learning load error)</h2><p dir="rtl">' + String(error.message || error) + '</p><button class="primary-button" onclick="location.reload()">تلاش دوباره (Retry)</button></section>';
    console.error("English Hub learning module:", error);
    throw error;
  });
  return learningLoadPromise.then(() => window.__englishHubLearningOpenPage(pageName));
}

function openPage(pageName) {
  const learningPages = ["speaking", "grammar", "vocabulary", "reading", "listening", "pronunciation", "writing", "tests", "progress", "profile", "placement"];
  if (learningPages.includes(pageName)) {
    if (window.__englishHubLearningReady && typeof window.__englishHubLearningOpenPage === "function") {
      return window.__englishHubLearningOpenPage(pageName);
    }
    return loadLearningPage(pageName);
  }
  const page = pageInfo[pageName];

  if (!page) return;

  heading.textContent = page.title;
  section.textContent = page.title;

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName
    );
  });

  if (pageName === "dashboard") {
    content.innerHTML = dashboardContent;
    welcome.style.display = "";
    stats.style.display = "";
    content.style.display = "";
    return;
  }

  welcome.style.display = "none";
  stats.style.display = "none";
  content.style.display = "";

  const panel = document.createElement("div");
  panel.className = "main-panel";

  const title = document.createElement("h2");
  title.textContent = `${page.icon} ${page.title}`;

  const description = document.createElement("p");
  description.textContent = page.description;

  const card = document.createElement("div");
  card.className = "placement-card";

  const message = document.createElement("p");
  message.textContent =
    "این بخش در حال آماده‌سازی است. درس‌ها و تمرین‌های جدید به‌زودی اضافه می‌شوند.";

  card.append(title, description, message);
  panel.appendChild(card);

  content.replaceChildren(panel);
}

// Navigation menu.
document.querySelectorAll(".navigation").forEach(navigation => {
  navigation.addEventListener("click", event => {
    const link = event.target.closest("[data-page]");

    if (!link) return;

    event.preventDefault();
    window.openPage(link.dataset.page);
  });
});

// Dashboard learning cards.
content.addEventListener("click", event => {
  const button = event.target.closest("[data-open]");

  if (!button) return;

  window.openPage(button.dataset.open);
});

// Start the application.
async function startApp() {
  try {
    if (!window.supabaseClient) {
      throw new Error("اتصال Supabase پیدا نشد. فایل supabase.js را بررسی کن.");
    }

    const user = await getCurrentUser();

    if (user) {
      await initializeApp();
    } else {
      showAuthScreen();
    }

  } catch (error) {
    showAuthScreen();
    showMessage(error.message || "خطا در بررسی حساب کاربری.");
  }
}

startApp();

console.log("English Hub authentication system loaded.");
