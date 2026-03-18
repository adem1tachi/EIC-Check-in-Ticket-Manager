// Minimal Supabase client loader and shared helpers

let supabase = null;

function initSupabase() {
  if (supabase) return supabase;
  
  // Check if Supabase library is loaded
  if (typeof window.supabase === 'undefined') {
    console.error("Supabase library not loaded. Check CDN script.");
    return null;
  }
  
  // Check if config is loaded
  if (!window.APP_CONFIG || !window.APP_CONFIG.SUPABASE_URL || !window.APP_CONFIG.SUPABASE_ANON_KEY) {
    console.error("Supabase config missing. Did you create config.js from config.example.js?");
    console.error("Expected window.APP_CONFIG with SUPABASE_URL and SUPABASE_ANON_KEY");
    return null;
  }
  
  // Validate config values
  if (!window.APP_CONFIG.SUPABASE_URL.includes('supabase.co') || 
      !window.APP_CONFIG.SUPABASE_ANON_KEY.startsWith('eyJ')) {
    console.error("Invalid Supabase credentials format. Please check config.js");
    return null;
  }
  
  // Supabase JS v2 via global 'supabase' from CDN
  try {
    supabase = window.supabase.createClient(
      window.APP_CONFIG.SUPABASE_URL,
      window.APP_CONFIG.SUPABASE_ANON_KEY
    );
    return supabase;
  } catch (error) {
    console.error("Failed to create Supabase client:", error);
    return null;
  }
}

function setStatus(el, message, type = "info") {
  if (!el) return;
  el.textContent = message;
  el.className = "status";
  if (type === "success") el.classList.add("success");
  if (type === "error") el.classList.add("error");
}

