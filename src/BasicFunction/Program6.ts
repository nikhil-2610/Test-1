/**
6.  Palindrome Check  [7 Marks] 

Write a function isPalindrome(str: string): boolean that returns true if the string reads the same forwards and backwards. 

Example:  isPalindrome("madam")  →  true   |   isPalindrome("hello")  →  false 
 */

function isPalindrome(str : string) : boolean{
    let string = str.split("").reverse().join("");
    if(str.toLowerCase() === string.toLowerCase()) return true;
    else return false;
}

console.log(isPalindrome("hello"));