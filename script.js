const buttons = document.querySelectorAll(".beli-btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const yakin = confirm("Apakah anda ingin membeli produk ini?");
    if (yakin) {
      const alamat = prompt("Masukkan alamat pengiriman:");
      if (alamat) {
        alert("✅ Paket akan segera dikirim ke: " + alamat + "\nSilahkan tunggu 😊");
      } else {
        alert("Alamat tidak boleh kosong!");
      }
    } else {
      alert("❌ Kembali ke menu utama.");
    }
  });
});