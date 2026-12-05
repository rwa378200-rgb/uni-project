document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("searchInput");
    const cards = document.querySelectorAll(".trendcont");
    const noResults = document.getElementById("noResults");

    console.log("input:", searchInput, "cards:", cards.length);

    if (!searchInput) return;

    searchInput.addEventListener("input", function () {
        const query = searchInput.value.toLowerCase().trim();
        let found = 0;

        cards.forEach(function (card) {
            const title = card.querySelector("h3").textContent.toLowerCase();
            const match = title.includes(query);
            card.style.display = match ? "" : "none";
            if (match) found++;
        });

        if (noResults) noResults.style.display = found === 0 ? "block" : "none";
    });
});const trendCards = document.querySelectorAll('.trendcont');
const trendObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle('show', entry.isIntersecting);
  });
}, { threshold: 0.1 });

document.querySelectorAll('.trendcont').forEach(card => trendObserver.observe(card));
