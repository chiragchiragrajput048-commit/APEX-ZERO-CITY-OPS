// PWA registration. This file does not modify the game engine.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch((error) => {
        console.warn("APEX ZERO: PWA service worker registration failed.", error);
      });
  });
}
