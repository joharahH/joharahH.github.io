// ---- Requirement 2: Form Validation (Contact Page) ----
function validateForm() {
    var name = document.getElementById("name-field").value;
    var email = document.getElementById("email-field").value;

    if (name === "" || email === "") {
        alert("Please fill out all required fields.");
        return false;
    }
    return true;
}

// ---- Requirement 3: Toggle Description (Projects Page) ----
function toggleDescription(descId) {
    var desc = document.getElementById(descId);
    if (desc.style.display === "none") {
        desc.style.display = "block";
    } else {
        desc.style.display = "none";
    }
}

// ---- Requirement 4 & 5: CV Hover + Homepage Load Time ----
window.onload = function() {

    // CV Page: blockquote hover effect using addEventListener
    var quote = document.getElementById("cv-quote");
    if (quote) {
        quote.addEventListener("mouseover", function() {
            quote.style.backgroundColor = "#e8d5f5";
            quote.style.fontStyle = "italic";
        });
        quote.addEventListener("mouseout", function() {
            quote.style.backgroundColor = "";
            quote.style.fontStyle = "";
        });
    }

    // Homepage: dynamically add load time to footer
    var intro = document.getElementById("intro");
    if (intro) {
        var footer = document.querySelector("footer");
        var p = document.createElement("p");
        var now = new Date();
        var text = document.createTextNode("Page loaded on: " + now.toString());
        p.appendChild(text);
        footer.appendChild(p);
    }
};
