/**
 * Clerk Authentication Configuration
 * 
 * This file initializes Clerk for frontend authentication across the application.
 * For Next.js pages in /clubs, Clerk is already configured via ClerkProvider in layout.tsx
 * This script handles authentication for static HTML pages at the root level.
 */

// Clerk Frontend API Key (Public)
const CLERK_PUBLISHABLE_KEY = 'pk_test_Y3VkZGx5LWdyaWZmb24tNzcuY2xlcmsuYWNjb3VudHMuZGV2JA';

// Clerk Application ID
const CLERK_APP_ID = 'app_3F9ZetLf1HxAZL5uGgfObJ9EJpF';

/**
 * Initialize Clerk for static pages
 * Loads the Clerk SDK and configures authentication UI
 */
function initializeClerk() {
  // Load Clerk SDK from CDN
  const script = document.createElement('script');
  script.src = 'https://cdn.clerk.com/clerk.js';
  script.setAttribute('data-clerk-publishable-key', CLERK_PUBLISHABLE_KEY);
  script.async = true;
  
  script.onload = () => {
    // Clerk SDK loaded successfully
    if (window.Clerk) {
      // Set up Clerk instance
      Clerk.load()
        .then(() => {
          console.log('[OK] Clerk initialized successfully');
          
          // Optional: Log user session status
          if (Clerk.user) {
            console.log('[OK] User logged in:', Clerk.user.email);
          } else {
            console.log('User not authenticated');
          }
        })
        .catch((error) => {
          console.error('[ERROR] Error initializing Clerk:', error);
        });
    }
  };
  
  script.onerror = () => {
    console.error('[ERROR] Failed to load Clerk SDK from CDN');
  };
  
  document.head.appendChild(script);
}

/**
 * Sign out user and redirect to home
 */
function signOutUser() {
  if (window.Clerk) {
    Clerk.signOut()
      .then(() => {
        console.log('[OK] User signed out');
        window.location.href = '/';
      })
      .catch((error) => {
        console.error('[ERROR] Error signing out:', error);
      });
  }
}

/**
 * Redirect to sign-in page
 */
function redirectToSignIn() {
  window.location.href = '/clubs/sign-in';
}

/**
 * Redirect to sign-up page
 */
function redirectToSignUp() {
  window.location.href = '/clubs/sign-up';
}

/**
 * Get current user session
 */
function getCurrentUser() {
  if (window.Clerk) {
    return Clerk.user;
  }
  return null;
}

/**
 * Check if user is authenticated
 */
function isUserAuthenticated() {
  return window.Clerk && window.Clerk.user !== null;
}

// Initialize Clerk when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeClerk);
} else {
  initializeClerk();
}

// Export functions for use in HTML
window.ClerkAuth = {
  signOut: signOutUser,
  redirectToSignIn,
  redirectToSignUp,
  getCurrentUser,
  isUserAuthenticated,
  publishableKey: CLERK_PUBLISHABLE_KEY,
  appId: CLERK_APP_ID,
};
