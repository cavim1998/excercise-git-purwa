let fullText = 'hello world'
let result = ''

let splitText = fullText.split(' ')

for (let i = 0; i <= splitText.length - 1; i++) {
  const text = splitText[i]
  const setText = text.charAt(0).toUpperCase() + text.slice(1, text.length)
  if (i !== splitText.length - 1) {
    result += setText + ' '
  } else {
    result += setText
  }
}

console.log(result)
