// The Archives app — bench build.
// Progressive only: the page reads and walks fine with this file absent.
// Its one job is to let the app be installed and to keep the page
// available offline once visited.

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {
      /* bench: offline caching is a nicety, never a gate */
    });
  });
}
