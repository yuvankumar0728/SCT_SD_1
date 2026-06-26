// ======================================
// Temperature Converter Pro
// Part 1
// ======================================

let currentScale = "C";

// Elements
const input = document.getElementById("temperature");

const celsiusValue = document.getElementById("celsiusValue");
const fahrenheitValue = document.getElementById("fahrenheitValue");
const kelvinValue = document.getElementById("kelvinValue");

const unitBadge = document.getElementById("unitBadge");

const factText = document.getElementById("factText");

const marker = document.getElementById("marker");
const scaleFill = document.getElementById("scaleFill");

const historyList = document.getElementById("historyList");

const toast = document.getElementById("toast");

const themeToggle = document.getElementById("themeToggle");

const convertBtn = document.getElementById("convertBtn");

// ==========================
// Theme
// ==========================

if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light");
    themeToggle.textContent = "☀️";

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        localStorage.setItem("theme", "light");
        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "🌙";

    }

});

// ==========================
// Scale Tabs
// ==========================

document.querySelectorAll(".tab").forEach(tab => {

    tab.addEventListener("click", () => {

        document.querySelectorAll(".tab").forEach(btn => {

            btn.classList.remove("active");

        });

        tab.classList.add("active");

        currentScale = tab.dataset.scale;

        if (currentScale === "K") {

            unitBadge.textContent = "K";

        } else {

            unitBadge.textContent = "°" + currentScale;

        }

        convertTemperature();

    });

});

// ==========================
// Convert Function
// ==========================

function convertTemperature() {

    if (input.value.trim() === "") {

        celsiusValue.textContent = "--";
        fahrenheitValue.textContent = "--";
        kelvinValue.textContent = "--";

        factText.textContent =
        "Enter a temperature to discover an interesting fact.";

        return;

    }

    const value = parseFloat(input.value);

    let celsius;

    switch (currentScale) {

        case "C":
            celsius = value;
            break;

        case "F":
            celsius = (value - 32) * 5 / 9;
            break;

        case "K":
            celsius = value - 273.15;
            break;

    }

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    celsiusValue.textContent =
        celsius.toFixed(2) + " °C";

    fahrenheitValue.textContent =
        fahrenheit.toFixed(2) + " °F";

    kelvinValue.textContent =
        kelvin.toFixed(2) + " K";
            // ==========================
    // Temperature Facts
    // ==========================

    if (celsius <= -273.15) {

        factText.textContent =
            "🧊 Absolute Zero (0 K) - Coldest possible temperature.";

    } else if (celsius <= 0) {

        factText.textContent =
            "❄️ Water freezes at 0°C.";

    } else if (celsius < 37) {

        factText.textContent =
            "🌤️ Pleasant temperature.";

    } else if (celsius === 37) {

        factText.textContent =
            "🧑 Normal human body temperature.";

    } else if (celsius < 100) {

        factText.textContent =
            "🔥 Hot temperature.";

    } else {

        factText.textContent =
            "♨️ Water boils at 100°C.";

    }

    // ==========================
    // Scale Animation
    // ==========================

    let percent = ((celsius + 50) / 200) * 100;

    percent = Math.max(0, Math.min(100, percent));

    marker.style.left = percent + "%";
    scaleFill.style.width = percent + "%";

    // Save History

    saveHistory(
        celsius.toFixed(2),
        fahrenheit.toFixed(2),
        kelvin.toFixed(2)
    );

} // convertTemperature() ends here


// ==========================
// History
// ==========================

function saveHistory(c, f, k) {

    let history = JSON.parse(
        localStorage.getItem("history")
    ) || [];

    history.unshift(`${c}°C | ${f}°F | ${k} K`);

    if (history.length > 5) {

        history.pop();

    }

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    loadHistory();

}

function loadHistory() {

    const history = JSON.parse(
        localStorage.getItem("history")
    ) || [];

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.innerHTML =
            "<li>No history available</li>";

        return;

    }

    history.forEach(item => {

        const li = document.createElement("li");

        li.textContent = item;

        historyList.appendChild(li);

    });

}
// ==========================
// Clear History
// ==========================

const clearHistoryBtn = document.getElementById("clearHistory");

clearHistoryBtn.addEventListener("click", () => {

    localStorage.removeItem("history");

    loadHistory();

});

// ==========================
// Copy Button
// ==========================

document.querySelectorAll(".copy").forEach(button => {

    button.addEventListener("click", () => {

        const target = button.dataset.copy;

        const text = document.getElementById(target).textContent;

        navigator.clipboard.writeText(text);

        showToast("Copied Successfully ✅");

    });

});

// ==========================
// Toast
// ==========================

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

// ==========================
// Button Click
// ==========================

convertBtn.addEventListener("click", () => {

    convertTemperature();

});

// ==========================
// Input Events
// ==========================

input.addEventListener("input", () => {

    convertTemperature();

});

input.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        convertTemperature();

    }

});
// ==========================
// Initial Setup
// ==========================

// Load previous history
loadHistory();

// Clear output if input is empty
if (input.value.trim() === "") {

    celsiusValue.textContent = "--";
    fahrenheitValue.textContent = "--";
    kelvinValue.textContent = "--";

    factText.textContent =
        "Enter a temperature to discover an interesting fact.";

} else {

    convertTemperature();

}

// ==========================
// Prevent Invalid Kelvin
// ==========================

input.addEventListener("blur", () => {

    if (currentScale === "K") {

        const value = parseFloat(input.value);

        if (!isNaN(value) && value < 0) {

            alert("Kelvin cannot be less than 0.");

            input.value = "0";

            convertTemperature();

        }

    }

});

// ==========================
// Reset Helper
// ==========================

function resetConverter() {

    input.value = "";

    celsiusValue.textContent = "--";
    fahrenheitValue.textContent = "--";
    kelvinValue.textContent = "--";

    marker.style.left = "50%";
    scaleFill.style.width = "50%";

    factText.textContent =
        "Enter a temperature to discover an interesting fact.";

}

// ==========================
// Console Message
// ==========================

console.log(
    "✅ Temperature Converter Pro Loaded Successfully!"
);