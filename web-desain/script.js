// Ambil swmua tombol yang memiliki class "filter-btn"
// (All, Desain Grafis, Desain 3D, Fotografi)
const semua_tombol = document.querySelectorAll (".filter-btn");
const semua_gambar = document.querySelectorAll ("gambar");

// karna setiap button harus bisa diklik, dan menjalankan fungsi yang sama
// maka kita gunakan perulangan
semua_tombol.forEach((tombol_satuan) => {
    tombol_satuan.addEventListener("click", () =>{
        // ubah tampilan active
        // hapus class "active" dari semua button
        semua_tombol.forEach ((btn) => btn.classList.remove("active"));

        // tambahkan class active ke tombol yang sedang active
        tombol_satuan.classList.add("active");
    });   
});