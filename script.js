/* ======================
   FADE-IN ON LOAD
====================== */
document.body.style.opacity = "0";
window.addEventListener("load", () => {
  document.body.style.transition = "opacity 0.8s ease";
  document.body.style.opacity = "1";
});

/* ======================
   SCROLL REVEAL (CLEAN)
====================== */
const cards = document.querySelectorAll(".card");

const revealCards = () => {
  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    const height = window.innerHeight;

    if (top < height - 120) {
      card.classList.add("show");
    }
  });
};

cards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealCards);
revealCards();

/* ======================
   ACTIVE NAV LINK
====================== */
const links = document.querySelectorAll("nav a");
const page = location.pathname.split("/").pop();

links.forEach(link => {
  if (link.getAttribute("href") === page) {
    link.style.color = "#22d3ee";
  }
});

/* ======================
   PARALLAX HERO IMAGE
====================== */
const profile = document.querySelector(".profile-img");

window.addEventListener("scroll", () => {
  if (profile) {
    profile.style.transform = `translateY(${window.scrollY * 0.08}px)`;
  }
});

/* ======================
   FOOTER YEAR
====================== */
const footerText = document.querySelector("footer p");
if (footerText) {
  footerText.textContent =
    `© ${new Date().getFullYear()} Yeguru Madhusudhan | Portfolio`;
}
