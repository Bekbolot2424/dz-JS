var string = String("Hello World")
var number = Number(15)
var none
console.log (string)
console.log (number)
console.log (none)
console.log (15>16)
console.log (15<16)
console.log (string * number)

var cash = Number(prompt("Your price"))

if (isNaN(cash)) {
  console.log("invalid number");
  alert ("invalid number")
} else {
  var sale = 0;
}

if (cash <100) {
    var sale = 0
} else if (cash >= 100 && cash < 500 ) {
    var sale = 5
}else if (cash >= 500 && cash < 1000) {
    var sale = 10
}else if (cash> 1000) {
    var sale = 15
}

var Total = cash - cash * sale / 100

console.log (`Сумма: $${cash}`)
console.log (`Cкидка: ${sale}%`)
console.log (`Общая сумма: $${Total.toFixed(2)}`)