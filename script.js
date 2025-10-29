// Image carousel
let current = 0;
const images = document.querySelectorAll(".carousel img");
images[current].style.display = "block";

document.getElementById("next").addEventListener("click", () => {
  images[current].style.display = "none";
  current = (current + 1) % images.length;
  images[current].style.display = "block";
});

document.getElementById("prev").addEventListener("click", () => {
  images[current].style.display = "none";
  current = (current - 1 + images.length) % images.length;
  images[current].style.display = "block";
});

// Simple form validation
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
});
