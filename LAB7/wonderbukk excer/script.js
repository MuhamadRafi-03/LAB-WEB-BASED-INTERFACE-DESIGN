
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");
const dots = document.getElementsByClassName("dot");

function showSlides() {
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    dots[i].classList.remove("active");
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active");
}

showSlides();
setInterval(showSlides, 3000);

// Progress Bar Animation
const bars = document.querySelectorAll(".bar-fill");
const reloadBtn = document.getElementById("reloadBars");

function fillProgressBars() {
  bars.forEach(function (bar) {
    bar.style.width = "0";
  });

  setTimeout(function () {
    bars.forEach(function (bar) {
      bar.style.width = bar.getAttribute("data-width");
    });
  }, 150);
}

fillProgressBars();
reloadBtn.addEventListener("click", fillProgressBars);

// Collapsible Section (FAQ)
const accordions = document.getElementsByClassName("accordion");

for (let i = 0; i < accordions.length; i++) {
  accordions[i].addEventListener("click", function () {
    this.classList.toggle("open");
    const panel = this.nextElementSibling;

    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}

// Form on Image Submit
const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const userEmail = document.getElementById("username").value;
  loginStatus.textContent = "Signed in as " + userEmail;
  loginForm.reset();
});