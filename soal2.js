let textPalindrome = 'madam'

let reversedText = textPalindrome.split('').reverse().join('')
if (textPalindrome === reversedText) {
  console.log('Palindrome')
} else {
  console.log('Bukan Palindrome')
}