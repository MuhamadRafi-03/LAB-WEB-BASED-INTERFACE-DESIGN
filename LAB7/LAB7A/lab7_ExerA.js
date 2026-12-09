// Automatic Slideshow Logic
let slideIndex = 0;

function showSlides() {
    // Error 2 (Line 37): Changed class name from "slides" to "slide" to match the HTML
    let slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Error 3 (Line 43): Changed slides[slideIndex] to slides[slideIndex - 1] for 0-based indexing
    slides[slideIndex - 1].style.display = "block";
    // Error 4 (Line 44): Removed () from showSlides() so it passes the function reference instead of calling it immediately
    setTimeout(showSlides, 3000);
}

showSlides();

// Part 2 (Step 6): Volunteer Registration Progress Bar, Percentage Text, Reset, and Full State
let progress = 0;
const progressBar = document.getElementById("bar");
// Error 5 (Line 49): Changed "Join" to "join" to match the button id casing
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");

joinBtn.addEventListener("click", function () {
    // Error 6 (Line 50): Changed <= 100 to < 100 so progress does not exceed 100%
    if (progress < 100) {
        progress += 10;
        // Error 7 (Line 52): Added "%" unit so CSS width is valid
        progressBar.style.width = progress + "%";
        progressBar.textContent = progress + "%";

        // Part 2 (Step 6): Display message and disable Join button when progress reaches 100%
        if (progress === 100) {
            statusMsg.textContent = "Registration full!";
            joinBtn.disabled = true;
        }
    }
});

// Part 2 (Step 6): Reset button restores progress bar, percentage text, and Join button
resetBtn.addEventListener("click", function () {
    progress = 0;
    progressBar.style.width = "0%";
    progressBar.textContent = "0%";
    statusMsg.textContent = "";
    joinBtn.disabled = false;
});

// Error 8 (Line 56): Added leading dot to ".collapsible" to properly select the class
// Part 2 (Step 7): Independent FAQ Accordion using querySelectorAll
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Select the answer panel immediately following the clicked question button
        const panel = btn.nextElementSibling;
        // Error 9 (Line 59): Changed assignment (=) to strict comparison (===)
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});