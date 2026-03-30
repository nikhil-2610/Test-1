/**
2.  Reverse a String  [5 Marks] 

Write a function reverseString(str: string): string that reverses the given string. 

Example:  reverseString("playwright")  →  "thgirwyalp" 

 */

function reverseString(str : string) : string {
    let reverse : string[] = [];
    for(let i = str.length - 1; i >= 0; i--){
        reverse.push(str.charAt(i));
    }
    return reverse.join("");
}

console.log(reverseString("playwright"));