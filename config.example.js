// Supabase Configuration
// Copy this file to config.js and fill in your real Supabase credentials.
// Get them from: Supabase Dashboard → Settings → API
// Do NOT commit config.js with real keys to a public repository.

(function() {
  'use strict';
  
  if (typeof window === 'undefined') {
    console.error('window object not available');
    return;
  }

  window.APP_CONFIG = {
    SUPABASE_URL: "https://your-project-id.supabase.co",
    SUPABASE_ANON_KEY: "your-anon-key"
  };

  // Validate config on load
  if (!window.APP_CONFIG.SUPABASE_URL || !window.APP_CONFIG.SUPABASE_ANON_KEY) {
    console.error('Supabase configuration is incomplete');
  } else if (!window.APP_CONFIG.SUPABASE_URL.includes('supabase.co')) {
    console.warn('SUPABASE_URL format may be incorrect');
  } else if (!window.APP_CONFIG.SUPABASE_ANON_KEY.startsWith('eyJ')) {
    console.warn('SUPABASE_ANON_KEY format may be incorrect (should start with eyJ)');
  }
})();
