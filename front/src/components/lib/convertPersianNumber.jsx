function convertToPersianNumber(inputNumber) {
  const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const inputString = inputNumber?.toString();

  let persianNumber = "";
  if (inputString) {
    for (let char of inputString) {
      if (!isNaN(char)) { // Check if character is a number
        persianNumber += persianNumbers[parseInt(char)];
      } else {
        persianNumber += char; // Keep the non-numeric character as is (useful for formatted numbers)
      }
    }
  }

  return persianNumber;
}
export default convertToPersianNumber