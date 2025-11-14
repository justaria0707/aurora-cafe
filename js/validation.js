// ------------------------------------------------------
// CONTACT FORM VALIDATION
// ------------------------------------------------------
$(document).ready(function () {

    const nameInput = $("#name");
    const emailInput = $("#email");
    const messageInput = $("#message");
    const passwordInput = $("#password");
    const confirmPasswordInput = $("#confirmPassword");

    const nameError = $("#nameError");
    const emailError = $("#emailError");
    const messageError = $("#messageError");
    const passwordError = $("#passwordError");
    const confirmError = $("#confirmError");

    const strengthBar = $("#strengthBar");
    const successMessage = $("#successMessage");

    // -----------------------------
    // Email validation RegEx
    // -----------------------------
    function validEmail(email) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email);
    }

    // -----------------------------
    // Password strength indicator
    // -----------------------------
    function checkStrength(password) {
        let strength = 0;

        if (password.length >= 6) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;

        if (strength === 0) {
            strengthBar.css("background", "#bbb");
        } else if (strength <= 2) {
            strengthBar.css("background", "red");
        } else if (strength === 3) {
            strengthBar.css("background", "orange");
        } else {
            strengthBar.css("background", "green");
        }
    }

    // -----------------------------
    // REAL-TIME VALIDATION
    // -----------------------------
    nameInput.on("input", function () {
        if (nameInput.val().trim() === "") {
            nameError.text("Name is required");
        } else {
            nameError.text("");
        }
    });

    emailInput.on("input", function () {
        if (!validEmail(emailInput.val())) {
            emailError.text("Invalid email address");
        } else {
            emailError.text("");
        }
    });

    messageInput.on("input", function () {
        if (messageInput.val().trim() === "") {
            messageError.text("Message cannot be empty");
        } else {
            messageError.text("");
        }
    });

    passwordInput.on("input", function () {
        checkStrength(passwordInput.val());

        if (passwordInput.val().length < 6) {
            passwordError.text("Password must be at least 6 characters");
        } else {
            passwordError.text("");
        }
    });

    confirmPasswordInput.on("input", function () {
        if (confirmPasswordInput.val() !== passwordInput.val()) {
            confirmError.text("Passwords do not match");
        } else {
            confirmError.text("");
        }
    });

    // -----------------------------
    // ON SUBMIT — FULL VALIDATION
    // -----------------------------
    $("#contactForm").on("submit", function (e) {
        e.preventDefault();

        let valid = true;

        // Name
        if (nameInput.val().trim() === "") {
            nameError.text("Name is required");
            valid = false;
        }

        // Email
        if (!validEmail(emailInput.val())) {
            emailError.text("Email is not valid");
            valid = false;
        }

        // Message
        if (messageInput.val().trim() === "") {
            messageError.text("Message cannot be empty");
            valid = false;
        }

        // Password
        if (passwordInput.val().length < 6) {
            passwordError.text("Password must be at least 6 characters");
            valid = false;
        }

        // Confirm password
        if (passwordInput.val() !== confirmPasswordInput.val()) {
            confirmError.text("Passwords do not match");
            valid = false;
        }

        // If all good
        if (valid) {
            successMessage.removeClass("d-none");

            setTimeout(() => {
                successMessage.addClass("d-none");
                $("#contactForm")[0].reset();
                strengthBar.css("background", "#bbb");
            }, 2500);
        }
    });
});
