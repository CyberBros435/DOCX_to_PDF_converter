const form = document.getElementById("docxForm");
const fileInput = document.getElementById("fileInput");
const statusDiv = document.getElementById("status");
const circle = document.getElementById("circle");
const statusText = document.getElementById("statusText");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a DOCX file.");
        return;
    }

    // ALLOWED MIME TYPES for DOCX
    const allowedMimes = [
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/msword"
    ];

    // EXTENSION CHECK + MIME CHECK
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith(".docx") && !allowedMimes.includes(file.type)) {
        alert("Only DOCX files are allowed!");
        fileInput.value = "";
        return;
    }

    // SHOW PROGRESS UI
    statusDiv.style.display = "block";
    circle.style.display = "block";
    statusText.textContent = "Checking file...";

    // Small UX delay
    await new Promise(r => setTimeout(r, 500));
    statusText.textContent = "Converting DOCX to PDF...";

    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await fetch("http://127.0.0.1:8500/convert-docx/", {
            method: "POST",
            body: formData
        });

        if (!response.ok) throw new Error("Conversion failed");

        // DOWNLOAD PDF
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "converted.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();

        statusText.textContent = "Conversion complete! ✔";

        // HIDE LOADER AFTER 2s
        setTimeout(() => {
            statusDiv.style.display = "none";
            circle.style.display = "none";
            fileInput.value = "";
        }, 2000);

    } catch (err) {
        statusText.textContent = "Error: " + err.message;
        circle.style.display = "none";
    }
});
