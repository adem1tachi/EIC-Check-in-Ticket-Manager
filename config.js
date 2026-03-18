// Supabase Configuration
// Replace the values below with your actual Supabase project credentials
// Get them from: Supabase Dashboard → Settings → API

(function() {
  'use strict';
  
  // Ensure window.APP_CONFIG is defined
  if (typeof window === 'undefined') {
    console.error('window object not available');
    return;
  }

  window.APP_CONFIG = {
    SUPABASE_URL: "https://uswgkridljuimcnnakpm.supabase.co",
    SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVzd2drcmlkbGp1aW1jbm5ha3BtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0NTc1MTUsImV4cCI6MjA4NjAzMzUxNX0.Rt_dbdv80U7zyOGzXZ9JKOvWLHjS7-G2QY26GoFRwro"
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
