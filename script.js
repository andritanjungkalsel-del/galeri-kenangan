const input = document.getElementById("photoInput");
const gallery = document.getElementById("gallery");

input.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {
        const card = document.createElement("div");
        card.className = "card";

        const tanggal = new Date().toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        card.innerHTML = `
            <img src="${event.target.result}" alt="Foto kenangan">
            <div class="info">
                <div class="date">📅 ${tanggal}</div>
                <div>☁️ Penyimpanan lokal</div>
                <button class="delete">🗑️ Hapus Foto</button>
            </div>
        `;

        card.querySelector(".delete").onclick = () => card.remove();
        gallery.prepend(card);
    };

    reader.readAsDataURL(file);
    input.value = "";
});
