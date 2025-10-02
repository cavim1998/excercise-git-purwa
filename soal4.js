let numberCurrency = 1000

let convertNumber = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR'
}).format(numberCurrency)

console.log(convertNumber)