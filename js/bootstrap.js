(() => {
  const version = "20261209-17";
  const sources = [
    "https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js",
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js"
  ];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Could not load " + src));
      document.head.appendChild(script);
    });
  }

  async function loadSupabase() {
    if (window.supabase && typeof window.supabase.createClient === "function") return true;
    for (const src of sources) {
      try {
        await loadScript(src);
        if (window.supabase && typeof window.supabase.createClient === "function") return true;
      } catch (error) {
        console.warn("Supabase CDN failed; trying fallback:", src);
      }
    }
    return false;
  }

  async function start() {
    const sdkLoaded = await loadSupabase();
    if (!sdkLoaded) {
      window.__englishHubSupabaseError = "کتابخانه اتصال بارگذاری نشد. اتصال اینترنت یا محدودیت CDN را بررسی کن.";
      console.error(window.__englishHubSupabaseError);
    }

    const localScripts = [
      "/js/supabase.js",
      "/js/auth.js",
      "/js/app.js",
      "/js/chat.js",
      "/js/learning.js"
    ];

    for (const src of localScripts) {
      try {
        await loadScript(src + "?v=" + version);
      } catch (error) {
        console.error("English Hub script failed:", src, error);
        const notice = document.createElement("div");
        notice.dir = "rtl";
        notice.style.cssText = "position:fixed;z-index:99999;top:12px;left:12px;right:12px;padding:14px;background:#fff0f0;color:#9b2222;border:1px solid #e5aaaa;border-radius:12px;font:14px Vazirmatn,sans-serif";
        notice.textContent = "بارگذاری یکی از فایل‌های برنامه ناموفق بود: " + src;
        document.body.appendChild(notice);
      }
    }
  }

  start();
})();