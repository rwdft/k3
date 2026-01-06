// === SUPABASE CLIENT ===
const supabaseUrl = 'https://ianpwqntmwqaycgvhukq.supabase.co';
const supabaseAnonKey = 'ISI_DENGAN_ANON_KEY_KAMU';

window.supabaseClient = supabase.createClient(
  supabaseUrl,
  supabaseAnonKey
);

// === AUTH GUARD ===
document.addEventListener('DOMContentLoaded', async () => {
  const {
    data: { user }
  } = await supabaseClient.auth.getUser();

  // Kalau belum login dan bukan di login page
  if (!user && !location.pathname.endsWith('index.html')) {
    window.location.href = 'index.html';
    return;
  }

  // Load navbar kalau ada
  const navContainer = document.getElementById('navbar');
  if (navContainer) {
    const res = await fetch('components/navbar.html');
    navContainer.innerHTML = await res.text();
  }
});

// === LOGOUT ===
document.addEventListener('click', async (e) => {
  if (e.target.id === 'btnLogout') {
    await supabaseClient.auth.signOut();
    window.location.href = 'index.html';
  }
});
