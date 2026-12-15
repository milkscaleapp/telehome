document.addEventListener("DOMContentLoaded", () => {
  const message = document.getElementById("selection-message");
  document.querySelectorAll("[data-service]").forEach((button) => {
    button.addEventListener("click", () => {
      const service = button.getAttribute("data-service");
      if (message) {
        message.textContent = service + " चुनी गई। ऑनलाइन बुकिंग backend जुड़ने के बाद उपलब्ध होगी।";
      }
    });
  });
});