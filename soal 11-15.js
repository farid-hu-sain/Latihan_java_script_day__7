let nama = ["xena", "tsaqif", "ucup", "irgi", "faiz"]
console.log(nama);
nama.sort();
console.log(nama);

let pelajaran = ["mtk", "biologi", "fisika", "kimia"]
let cari = pelajaran.includes("kimia")
console.log(cari);

let hari = ["senin", "selasa", "rabu", "kamis", "jumat", "sabtu", "minggu"]
let harikerja = hari.slice(0,5)
console.log(harikerja)

let negara = ["indonesia", "jepang", "belanda", "portugal", "inggris"]
negara.forEach(function(a, b, c) {
    console.log(`Negara ke-${b}: ${a}`);
});

let angka = [1, 2, 3, 4]
let pangkat = angka.map(function(num) {
    return num * num;
});
console.log(pangkat)



