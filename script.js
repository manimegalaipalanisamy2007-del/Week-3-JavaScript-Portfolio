// 1. Dark / Light Mode

const themeButton = document.createElement("button");

themeButton.innerText = "🌙 Dark Mode";

themeButton.style.position = "fixed";
themeButton.style.top = "15px";
themeButton.style.right = "15px";
themeButton.style.padding = "10px";
themeButton.style.cursor = "pointer";
themeButton.style.zIndex = "1000";

document.body.appendChild(themeButton);

themeButton.addEventListener("click", function () {
document.body.classList.toggle("dark-mode");

if (document.body.classList.contains("dark-mode")) {
    document.body.style.backgroundColor = "#151515";
    document.body.style.color = "white";
    themeButton.innerText = "☀️ Light Mode";
} else {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    themeButton.innerText = "🌙 Dark Mode";
}

});

// 2. Contact Form Validation

const contactForm = document.querySelector("form");

if (contactForm) {
contactForm.addEventListener("submit", function (event) {

    const emailInput = contactForm.querySelector('input[type="email"]');

    if (emailInput) {
        const email = emailInput.value.trim();

        if (email === "" || !email.includes("@") || !email.includes(".")) {
            event.preventDefault();
            alert("Please enter a valid email address!");
            emailInput.focus();
        } else {
            alert("Your email is valid!");
        }
    }
});

}

// 3. Back to Top Button

const topButton = document.createElement("button");

topButton.innerText = "⬆ Back to Top";

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "12px";
topButton.style.backgroundColor = "#ff6600";
topButton.style.color = "white";
topButton.style.border = "none";
topButton.style.borderRadius = "8px";
topButton.style.cursor = "pointer";

document.body.appendChild(topButton);

topButton.style.display = "none";

window.addEventListener("scroll", function () {
if (window.scrollY > 200) {
topButton.style.display = "block";
} else {
topButton.style.display = "none";
}
});

topButton.addEventListener("click", function () {
window.scrollTo({
top: 0,
behavior: "smooth"
});
});