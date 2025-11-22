document.addEventListener("DOMContentLoaded", () => {
   
    // Category click (for services)
    const cards = document.querySelectorAll(".card");
    if (cards.length > 0) {
      cards.forEach(card => {
        card.addEventListener("click", () => {
          const category = card.getAttribute("data-category");
          console.log("Clicked:", category);
          window.location.href = `services.html?category=${category}`;
        });
      });
    } else {
      console.warn("⚠️ No service cards found in DOM.");
    }
  });
  
  