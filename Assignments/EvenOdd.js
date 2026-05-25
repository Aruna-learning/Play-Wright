console.log("To Find A Number is Odd/Even")
function isOddOrEven(number) {
let result = ""
    if (number % 2 === 0) {
        result='Even Number';
    } else {
        result='Odd Number'
    }
    return result;
}
console.log(isOddOrEven(4))
console.log(isOddOrEven(5))
console.log(isOddOrEven(1+1))
console.log(isOddOrEven(0))
console.log(isOddOrEven(9-2))
console.log(isOddOrEven(4*6))