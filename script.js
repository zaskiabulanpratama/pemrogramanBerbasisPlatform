function hitungHargaAkhir(totalBelanja) {
    let diskon = 0;

    if (totalBelanja > 1000000) {
        diskon = 0.15;
    } else if (totalBelanja > 500000) {
        diskon = 0.10;
    }

    let hargaAkhir = totalBelanja - (totalBelanja * diskon);
    return hargaAkhir;
}

function prosesHitung() {
    let totalBelanja = document.getElementById("belanja").value;
    totalBelanja = parseFloat(totalBelanja);

    let hargaAkhir = hitungHargaAkhir(totalBelanja);

    document.getElementById("hasil").innerText =
      "Harga Akhir Setelah Diskon: Rp" + hargaAkhir.toLocaleString("id-ID");
}
