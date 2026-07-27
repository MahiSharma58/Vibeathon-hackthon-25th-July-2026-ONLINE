/* ==========================================================================
   IntelliDine AI — Runtime Configuration
   
   Set window.ID_API_BASE before data.js loads to point the frontend
   at your backend. For local development this is auto-detected.
   
   FOR DEPLOYMENT: update the URL below to your Render backend URL, e.g.:
   window.ID_API_BASE = "https://intellidine-api.onrender.com/api";
   ========================================================================== */
(function () {
  // Auto-detect: if served from the same origin as the API, use relative path.
  // If opened as a file:// or on a different origin, fall back to localhost.
  if (typeof window.ID_API_BASE === "undefined") {
    if (location.protocol === "file:") {
      window.ID_API_BASE = "http://localhost:5000/api";
    } else {
      window.ID_API_BASE = location.origin + "/api";
    }
  }
})();
