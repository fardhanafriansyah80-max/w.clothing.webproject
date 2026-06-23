document.addEventListener("DOMContentLoaded", function () {
  // === 1. LOGIKA RESPONSIVE HAMBURGER MENU DROPDOWN ===
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      navMenu.classList.toggle("active");
    });

    // Menutup menu mobile jika area di luar menu diklik
    document.addEventListener("click", function (e) {
      if (!navMenu.contains(e.target) && e.target !== menuToggle) {
        navMenu.classList.remove("active");
      }
    });
  }

  // === 2. INTERACTIVE AUTOMATED PRICE CALCULATOR ENGINE ===
  const productBlocks = document.querySelectorAll(".product-block");

  productBlocks.forEach(function (block) {
    const basePrice = parseInt(block.getAttribute("data-base-price")) || 0;
    const productName = block.getAttribute("data-product-name") || "Produk";

    const kategoriSelect = block.querySelector(".kategori-select");
    const dewasaSizeGroup = block.querySelector(".dewasa-size-group");
    const anakSizeGroup = block.querySelector(".anak-size-group");

    const sizeSelect = block.querySelector(".size-select");
    const sizeAnakSelect = block.querySelector(".size-anak-select");
    const lenganSelect = block.querySelector(".lengan-select");
    const materialSelect = block.querySelector(".material-select");

    const priceDisplay = block.querySelector(".price");
    const whatsappBtn = block.querySelector(".whatsapp-order-btn");

    function calculateFinalPrice() {
      let currentKategori = kategoriSelect ? kategoriSelect.value : "";
      let optionAddonPrice = 0;
      let selectedSizeText = "Standar";

      // 1. Tampilkan / Sembunyikan Opsi Sesuai Kategori Pilihan
      if (currentKategori === "dewasa") {
        if (dewasaSizeGroup) dewasaSizeGroup.style.display = "block";
        if (anakSizeGroup) anakSizeGroup.style.display = "none";
        if (sizeSelect) {
          optionAddonPrice += parseInt(sizeSelect.value) || 0;
          selectedSizeText = sizeSelect.options[sizeSelect.selectedIndex].text;
        }
      } else if (currentKategori === "anak") {
        if (dewasaSizeGroup) dewasaSizeGroup.style.display = "none";
        if (anakSizeGroup) anakSizeGroup.style.display = "block";
        if (sizeAnakSelect) {
          optionAddonPrice += parseInt(sizeAnakSelect.value) || 0;
          selectedSizeText =
            sizeAnakSelect.options[sizeAnakSelect.selectedIndex].text;
        }
      } else {
        if (dewasaSizeGroup) dewasaSizeGroup.style.display = "none";
        if (anakSizeGroup) anakSizeGroup.style.display = "none";
      }

      // 2. Tambahkan Ekstra Harga Lengan dan Material Bahan Kaos
      if (lenganSelect) optionAddonPrice += parseInt(lenganSelect.value) || 0;
      if (materialSelect)
        optionAddonPrice += parseInt(materialSelect.value) || 0;

      // 3. Jumlahkan Total Akhir
      const finalPrice = basePrice + optionAddonPrice;

      // 4. Update Tampilan Angka Elemen Mata Uang di HTML
      if (priceDisplay) {
        priceDisplay.textContent = "Rp " + finalPrice.toLocaleString("id-ID");
      }

      // 5. Update Link API WhatsApp Otomatis Beserta Isi Teks Template Pesanan Rapi
      if (whatsappBtn) {
        let textLengan = lenganSelect
          ? lenganSelect.options[lenganSelect.selectedIndex].text
          : "Standard";
        let textMaterial = materialSelect
          ? materialSelect.options[materialSelect.selectedIndex].text
          : "Standard";
        let textKategoriFormatted = currentKategori
          ? currentKategori.toUpperCase()
          : "Belum Pilih Kategori";

        let messageTemplate =
          `Halo W.Clothing! 👋\n\nSaya tertarik memesan produk berikut via website:\n` +
          `• *Produk:* ${productName}\n` +
          `• *Kategori:* ${textKategoriFormatted}\n` +
          `• *Ukuran:* ${selectedSizeText}\n` +
          `• *Model Lengan:* ${textLengan}\n` +
          `• *Bahan Kaos:* ${textMaterial}\n\n` +
          `• *Estimasi Harga Satuan:* Rp ${finalPrice.toLocaleString("id-ID")}\n\n` +
          `Mohon informasi langkah instruksi order produksi selanjutnya. Terima kasih!`;

        whatsappBtn.href =
          "https://wa.me/6285742025175?text=" +
          encodeURIComponent(messageTemplate);
        whatsappBtn.target = "_blank";
      }
    }

    // Pasangkan trigger event listener ke seluruh kolom input form dropdown
    if (kategoriSelect)
      kategoriSelect.addEventListener("change", calculateFinalPrice);
    if (sizeSelect) sizeSelect.addEventListener("change", calculateFinalPrice);
    if (sizeAnakSelect)
      sizeAnakSelect.addEventListener("change", calculateFinalPrice);
    if (lenganSelect)
      lenganSelect.addEventListener("change", calculateFinalPrice);
    if (materialSelect)
      materialSelect.addEventListener("change", calculateFinalPrice);

    // Jalankan kalkulasi di awal muat halaman
    calculateFinalPrice();
  });

  // === 3. INISIALISASI LIBRARY ANIMASI AOS (ANIMATE ON SCROLL) ===
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 120,
    });
  }
});
