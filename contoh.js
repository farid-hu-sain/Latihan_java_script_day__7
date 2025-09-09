// Array
let mobil = ["Avanza", "CRV", "Xenia", "Brio", "Jazz"]

console.log(mobil[2]);
// yang muncul = Xenia
console.log(mobil.length);
// yang muncul = 5


for (let i = 0; i < mobil.length; i++){
    (mobil.indexOf("Xenia"))
}
console.log(mobil.indexOf("Xenia"))
// mencari "Xenia" pad index berapa


for (let i = 0; i < mobil.length; i++){
    if (mobil.includes == "Xenia")
        console.log(i)
}
console.log(mobil.includes("Xenia"))
// hanya mendetek ada atau tidak data tersebut (true or false)

for (let Start = 0; Start < mobil.length; Start++){
    if (mobil[Start] == "Xenia"){
        console.log ("Xenia ada di index ke " + Start)
        Start += mobil.length; 
        break;
        // memberhentikan data, tanpa "break" maka looping akan berjalan sampai jumlah string didalam array habis
    }else{
        console.log ("bukan Xenia, itu mobil " + mobil[Start])
        }
    }
// looping yang digunakan untuk mencari data :"Xenia"
// Output = Xenia ada di index ke 2

let data = "p"
let mobil1 = ["Avanza", 67, true, data, ["Brio", "Jazz"]]
console.log (mobil1[4][0])

function renderArray (Arr){
    let hasil = " ";
    let hasil2 = [];
    if (Array.isArray(Arr)){
        for(start = 0; start < Arr.length; start++){
            hasil += `${Arr[start]} \n`;
            hasil2.push(Arr[start]);
            }
        // melakukan looping dan menyusun data data yang ada didalam
    } else {
        return "bukan array";
    }
    return hasil2;
}
console.log(renderArray(mobil1));
console.table(renderArray(mobil1));

// Array.isArray = mengecek Array atau bukan

let data2 = "p"
let mobil2 = ['Avanza','Merah',150000000,['nos','sayap',"center",['Avanza b1',"avanza  b2","Avanza b3"]]]
console.log (mobil2[3][3][0])

function renderArray3 (Arr){
    let hasil2 = [];
    if (Array.isArray(Arr)){
        for(start = 0; start < Arr.length; start++){
           if (Array.isArray(Arr[start])){
            for (let start2 = 0; start2 < Arr[start].length; start2++){
                if (Array.isArray(Arr[start][start2])){
                    for (let start3 = 0; start3 < Arr[start][start2].length; start3++){
                        hasil2.push(Arr[start][start2][start3]);
                    }
                }else{
                hasil2.push(Arr[start][start2]);
                }
            }
        }else {
        hasil2.push(Arr[start]);
        }
    }
        }else {
        return "bukan array";
        }
    return hasil2;
}


console.log(renderArray3(mobil2));
console.table(renderArray3(mobil2));

const products = ["Laptop", "Mouse", "Keyboard", "Monitor"]
console.log(products[0]);
// yang muncul = Laptop
console.log (products.length)
// yang muncul = 4
products.push("Gamepad")
console.log(products);
// "Gamepad akan masuk kedalam Array product"
console.table(products);
console.log(`1. ${products}[0]`);
console.log(`panjang data dalam array adalah : ${products.length}`);
for (let i = 0; i < products.length; i++) {
  console.log(`${i + 1}. ${products[i]}`);
}
//melakukan looping dan menamapilkan data sesuai dengan nomor urutnya dan juga diberi nomor urut

const fruit = ["apple", "banana", "orange"]
const removedcolor = fruit.pop()
console.log(fruit);
console.log(removedcolor);
// menghapus bagian akhir dari Array ("orange" hilang)

const number = [1, 2, 3, 4, 5];
number.forEach(function(a, b, c) {
    console.log(`urutan loop ke ${b} pada data Array ${a}`);
});


// peraturan forEach (a: item, b: index, c: Array)
function printArray(a,b,c){
    console.log(c[b]);
    // memanggil Array berdasarkan indexnya
}
number.forEach(printArray);

const kota = ["Jakarta", "Bandung", "Surabaya",]
console.log(kota.includes("Bandung"))
console.log(kota.includes("Medan"))
// mengecek apakah data tersebut ada atau tidak pada sebuah array (jawabannya hanya bolean)
kota.unshift("Bekasi")
// menambah Array baru pada awal Array
kota.shift()
// menghapus elemen pertama array

const binatang = ["kucing", "anjing", "kelinci"]
console.log(binatang.indexOf("kelinci"));
console.log(binatang.indexOf("hamster"));
// console.log(binatang.indexOf("hamster")); output akan muncul "-1". "-1" disini bukan berarti sebagai posisi index. tapi pemberitahuan bahwa elemen tersebut tidak ada didalam Array

function fibonacci(n) {
  let hasil = [0, 1]; 
  for (let i = 2; i < n; i++) {
    hasil[i] = hasil[i - 1] + hasil[i - 2];
  }
  return hasil;
}
console.log(fibonacci(100));
