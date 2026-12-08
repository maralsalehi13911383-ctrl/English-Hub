
// ثبت‌نام کاربر
async function signUp(email, password, fullName) {
  const { data, error } = await window.supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName
      }
    }
  });

  if (error) {
    throw error;
  }

  return data;
}

// ورود کاربر
async function signIn(email, password) {
  const { data, error } = await window.supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    throw error;
  }

  return data;
}

// خروج کاربر
async function signOut() {
  const { error } = await window.supabaseClient.auth.signOut();

  if (error) {
    throw error;
  }
}

// دریافت کاربر فعلی
async function getCurrentUser() {
  const { data, error } = await window.supabaseClient.auth.getUser();

  if (error) {
    throw error;
  }

  return data.user;
}

// بررسی وضعیت ورود
async function checkAuth() {
  return getCurrentUser();
}
