const film = ["naruto", "one piece", "bleach"]
film[1] = "dragon ball"
console.log(film)

const olahraga = ["voli", "basket", "sepak bola"]
olahraga.unshift("renang")
console.log(olahraga)

let bulan = ["januari", "februari", "maret", "april", "mei"]
let tambahbulan = bulan.shift()
console.log(tambahbulan);

const makananringan = ["snack", "eskrim", "gorengan"] 
const makananberat =  ["nasi goreng", "mie goreng", "sate"]
const gabungan = makananringan.concat(makananberat)
console.log(gabungan)

const huruf = ["a", "b", "c", "d", "e"]
huruf.reverse()
console.log(huruf)