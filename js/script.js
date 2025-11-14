// ------------------------------------------------------
// DARK / LIGHT THEME SWITCHER
// ------------------------------------------------------

const themeToggle = document.createElement("div");
themeToggle.classList.add("theme-toggle");

// Default icon (moon for light mode)
themeToggle.innerHTML = "🌙";
document.body.appendChild(themeToggle);

// Load theme from storage
let currentTheme = localStorage.getItem("theme") || "light";

if (currentTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.innerHTML = "☀️";
}

// Toggle on click
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeToggle.innerHTML = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.innerHTML = "🌙";
        localStorage.setItem("theme", "light");
    }
});

// Smooth fade when theme changes
document.body.style.transition = "background-color 0.4s ease, color 0.4s ease";


// ------------------------------------------------------
// MENU MODAL (Details)
// ------------------------------------------------------
$(document).on("click", "[data-bs-target='#itemModal']", function () {
    let title = $(this).data("title");
    let description = $(this).data("description");

    $("#modalTitle").text(title);
    $("#modalDesc").text(description);
});


// ------------------------------------------------------
// LIVE SEARCH FOR MENU
// ------------------------------------------------------
$("#menuSearch").on("keyup", function () {
    let value = $(this).val().toLowerCase();

    $(".menu-item").filter(function () {
        $(this).toggle($(this).attr("data-name").toLowerCase().includes(value));
    });
});


// ------------------------------------------------------
// GALLERY FILTER BUTTONS
// ------------------------------------------------------
$(".filter-btn").on("click", function () {
    let filter = $(this).attr("data-filter");

    if (filter === "all") {
        $(".gallery-item").fadeIn();
    } else {
        $(".gallery-item").hide();
        $("." + filter).fadeIn();
    }
});


// ------------------------------------------------------
// LIGHTBOX FOR GALLERY IMAGES
// ------------------------------------------------------
$(".gallery-img").on("click", function () {
    let src = $(this).attr("src");

    $("#lightboxImage").attr("src", src);
    $("#lightboxModal").modal("show");
});


// ------------------------------------------------------
// WEATHER API (OPTIONAL)
// ------------------------------------------------------
if (document.getElementById("weatherBox")) {
    const latitude = 51.1694;
    const longitude = 71.4491;

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
        .then(response => response.json())
        .then(data => {
            const weather = data.current_weather;

            let temp = weather.temperature;
            let wind = weather.windspeed;
            let code = weather.weathercode;

            let condition = "Clear";
            if (code === 2) condition = "Partly cloudy";
            else if (code === 3) condition = "Cloudy";
            else if (code === 61) condition = "Rain";
            else if (code === 71) condition = "Snow";
            else if (code === 95) condition = "Thunderstorm";

            document.getElementById("weatherBox").innerHTML = `
                <strong>Temperature:</strong> ${temp}°C <br>
                <strong>Condition:</strong> ${condition} <br>
                <strong>Wind:</strong> ${wind} km/h
            `;
        })
        .catch(() => {
            document.getElementById("weatherBox").innerHTML = "Unable to load weather.";
        });
}
