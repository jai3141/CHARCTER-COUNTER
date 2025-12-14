
    const textarea = document.getElementById("message");
    const counter = document.getElementById("counter");
    const warning = document.getElementById("warning");

    const maxLength = 200;

    textarea.addEventListener("input", () => {
        let length = textarea.value.length;

        if (length > maxLength) {
            textarea.value = textarea.value.slice(0, maxLength);
            length = maxLength;
            warning.style.display = "block";
        } else {
            warning.style.display = "none";
        }

        counter.textContent = `${length} / ${maxLength} characters`;
    });
