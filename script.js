/* ================= POPUP ================= */

function openPopup(icon, title, text) {
    document.getElementById("popupIcon").innerHTML = icon;
    document.getElementById("popupTitle").innerHTML = title;
    document.getElementById("popupText").innerHTML = text;
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

/* Close popup when clicking outside */

document.getElementById("popup").addEventListener("click", function(event) {
    if (event.target === this) {
        closePopup();
    }
});

/* ================= DARK MODE ================= */

function changeTheme() {
    document.body.classList.toggle("dark");

    let button = document.getElementById("themeBtn");

    if (document.body.classList.contains("dark")) {
        button.innerHTML = "☀️";
    } else {
        button.innerHTML = "🌙";
    }
}

/* ================= QUOTES ================= */

function newQuote() {
    let quotes = [
        "Be yourself. Your vibe is your superpower. ✨",
        "Believe in yourself and keep going. 💕",
        "Your happiness matters too. 🌸",
        "You are stronger than you think. 🦋",
        "Make yourself proud. 🎀",
        "Enjoy the little things in life. 🌷",
        "You deserve your own love too. 💗",
        "Create your own happiness. ✨"
    ];

    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerHTML = quotes[random];
}

/* ================= CONTACT FORM ================= */

function submitForm(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    alert(
        "Thank you, " + name +
        "! 💕 Your message has been received."
    );

    event.target.reset();
}

/* ================= SEARCH ================= */

function searchContent() {
    let search = document.getElementById("search").value.toLowerCase();
    let result = document.getElementById("searchResult");

    if (search === "") {
        result.innerHTML = "Start typing to search HERSPACE.";
    }

    else if (search.includes("makeup")) {
        result.innerHTML = "💄 Makeup found! Scroll to the Beauty section.";
        document.getElementById("beauty").scrollIntoView();
    }

    else if (search.includes("beauty")) {
        result.innerHTML = "💄 Beauty section found!";
        document.getElementById("beauty").scrollIntoView();
    }

    else if (search.includes("skin")) {
        result.innerHTML = "🧴 Skincare found!";
        document.getElementById("beauty").scrollIntoView();
    }

    else if (search.includes("fashion")) {
        result.innerHTML = "👗 Fashion section found!";
        document.getElementById("fashion").scrollIntoView();
    }

    else if (search.includes("outfit")) {
        result.innerHTML = "👗 Outfit ideas found!";
        document.getElementById("fashion").scrollIntoView();
    }

    else if (search.includes("music")) {
        result.innerHTML = "🎶 Music section found!";
        document.getElementById("music").scrollIntoView();
    }

    else if (search.includes("dance")) {
        result.innerHTML = "💃 Dancing found!";
        document.getElementById("hobbies").scrollIntoView();
    }

    else if (search.includes("drawing")) {
        result.innerHTML = "🎨 Drawing found!";
        document.getElementById("hobbies").scrollIntoView();
    }

    else if (search.includes("shopping")) {
        result.innerHTML = "🛍️ Shopping found!";
        document.getElementById("hobbies").scrollIntoView();
    }

    else if (search.includes("reading")) {
        result.innerHTML = "📖 Reading found!";
        document.getElementById("selfcare").scrollIntoView();
    }

    else if (search.includes("self")) {
        result.innerHTML = "🌸 Self-Care section found!";
        document.getElementById("selfcare").scrollIntoView();
    }

    else {
        result.innerHTML = "Sorry! No matching option found. 💕";
    }
}