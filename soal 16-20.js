let nilai = [20, 40, 60, 80, 100]
let gakremedial = nilai.filter(function(lulus){
    return lulus >= 70;
})
console.log(gakremedial);

let harga = [ 10000, 20000, 30000, 40000, 50000]
let total = harga.reduce (function(a, b){
    return a + b;
})
console.log(total)

let nama = ["xena", "tsaqif", "ucup", "irgi", "faiz"]
let cari = nama.find(function (orang) {
    return orang.startsWith("f");    
})
console.log(cari)

let tinggi = [140, 150, 160, 170, 180]
let diatas = tinggi.some(function (cek) {
    return cek > 170;
})
let dibawah = tinggi.every(function (cek) {
    return cek < 170;
})
console.log(diatas)
console.log(dibawah)

let angka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let hasil = angka.filter(function(num) 
            {return num % 2 !== 0;})
            .map(function(num) 
            {return num * 2;})
            .reduce(function(sum, num) 
            {return sum + num;})
console.log(hasil)