document.getElementById("year").textContent = new Date().getFullYear();

// 2. Fitur Mode Gelap / Terang (Dark Mode)
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Mode Terang";
    } else {
        themeToggle.textContent = "🌙 Mode Gelap";
    }
});

// 3. Fitur Tombol Sapaan Otomatis Berdasarkan Jam
const greetBtn = document.getElementById("greetBtn");
const greetingText = document.getElementById("greetingText");

greetBtn.addEventListener("click", function () {
    const jam = new Date().getHours();
    let sapaan = "";

    if (jam >= 4 && jam < 11) {
        sapaan = "Selamat Pagi! Semoga harimu menyenangkan 😊";
    } else if (jam >= 11 && jam < 15) {
        sapaan = "Selamat Siang! Tetap semangat beraktivitas ☀️";
    } else if (jam >= 15 && jam < 18) {
        sapaan = "Selamat Sore! Jangan lupa istirahat sejenak 🌤️";
    } else {
        sapaan = "Selamat Malam! Terima kasih sudah berkunjung 🌙";
    }

    greetingText.textContent = sapaan;
});

// 4. Fitur Tombol Kontak (Alert Sederhana)
const contactBtn = document.getElementById("contactBtn");
contactBtn.addEventListener("click", function () {
    alert(
        "Silakan hubungi saya melalui:\n" +
        "Email: cantikaloviani@gmail. com\n" +
        "WhatsApp: 0821-4576-3490"
    );
});
