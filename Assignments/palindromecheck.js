function palindrome(word)
{
    let length=word.length
    let n=length-1
    console.log("The word has " +length+ " letters")
    let reverseword=""
    for(i=0; i<=n; i++)
    {
        reverseword=reverseword+word.charAt(n-i)
    }
    if(word==reverseword)
    console.log("The word to check for Palindrome is " +word+ " - is a palindrome")
else
    console.log("The word to check for Palindrome is " +word+ " - is not a palindrome")
}

//Main Program to check and print palindrome results
console.log("Test Check for Palindrome or Not:")
console.log("")
palindrome("MAM")
console.log("_________________________")
palindrome("malayalam")
console.log("_________________________")
palindrome("cute")
console.log("")
console.log("***END Of PALINDROME CHECK***")
