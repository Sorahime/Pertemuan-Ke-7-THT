document.addEventListener("DOMContentLoaded", function () {
    
    const contactForm = document.getElementById("contactForm");

    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const messageInput = document.getElementById("messageInput");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("successMessage");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let isValid = true;

        // RESET ERROR
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        successMessage.style.display = "none";

        nameInput.classList.remove("input-error");
        emailInput.classList.remove("input-error");
        messageInput.classList.remove("input-error");

        // VALIDASI NAMA
        if (nameInput.value.trim() === "") {
            nameError.textContent = "Nama tidak boleh kosong!";
            nameInput.classList.add("input-error");
            isValid = false;
        }

        // VALIDASI EMAIL
        if (emailInput.value.trim() === "") {
            emailError.textContent = "Email tidak boleh kosong!";
            emailInput.classList.add("input-error");
            isValid = false;
        } else if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
            emailError.textContent = "Format email tidak valid!";
            emailInput.classList.add("input-error");
            isValid = false;
        }

        // VALIDASI PESAN
        if (messageInput.value.trim() === "") {
            messageError.textContent = "Pesan tidak boleh kosong!";
            messageInput.classList.add("input-error");
            isValid = false;
        }

        //ERROR? STOP
        if (!isValid) return;

        // SUCCESS? Tampilan Sukses:'D
        successMessage.style.display = "block";

        // RESET
        contactForm.reset();
    });
});
