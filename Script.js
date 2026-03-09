document.addEventListener("click",
    function () {
        document.getElementById("suara").play();
    }
);


const tombol = document.getElementById("tombollogin")
const pesan = document.getElementById("notif")

tombol.addEventListener("click", function () {
    const nama = document.getElementById("masuknama").value.trim();
    const pw = document.getElementById("masukpw").value.trim();
    if (nama !== "owo" || pw !== "owi02") {
        pesan.textContent = "Username atau Password kamu invalid, tidak boleh masuk 🤪";
        pesan.style.opacity = "0";
        setTimeout(function () {
            pesan.textContent = "Username atau Password kamu invalid, tidak boleh masuk 🤪";
            pesan.style.opacity = "1";
        }, 350);
    }
    else {
        window.location.href = "https://www.instagram.com/ndk_300?igsh=djZmajE4M2k4eTFi"
    }
});


