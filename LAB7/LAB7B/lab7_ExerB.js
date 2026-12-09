// Coach Contact Button
const contactBtn = document.getElementById("contact-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
    contactInfo.textContent = "Email: irfan@kampusfit.edu | Phone: 013-9876543";
});


const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const activity = document.getElementById("activity");

const progressBar = document.getElementById("progress-bar");
const progressMsg = document.getElementById("progress-msg");
const form = document.getElementById("membership-form");

function updateProgress() {
    let filled = 0;

    if (fullname.value.trim() !== "") filled++;
    if (email.value.trim() !== "") filled++;
    if (phone.value.trim() !== "") filled++;
    if (activity.value !== "") filled++;

    const percent = filled * 25;
    progressBar.style.width = percent + "%";
    progressBar.textContent = percent + "%";

    if (percent === 100) {
        progressMsg.textContent = "Ready to submit!";
    } else {
        progressMsg.textContent = "";
    }
}


fullname.addEventListener("input", updateProgress);
email.addEventListener("input", updateProgress);
phone.addEventListener("input", updateProgress);
activity.addEventListener("change", updateProgress);


form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Registration submitted! Welcome to Kampus Fit Club.");
    form.reset();
    updateProgress();
});