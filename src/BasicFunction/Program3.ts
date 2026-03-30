/**
 3.  Count Vowels  [5 Marks] 

Write a function countVowels(str: string): number that counts vowels (a, e, i, o, u) in a string. 

Example:  countVowels("automation")  →  6 
 */

function countVowels(str : string) : number{
     let count = 0;
     for(let i = 0; i < str.length; i++){
        let character = str.charAt(i);
        if(character === "a" || character === "e" || character === "i" || character === "o" || character === "u"){
            count++;
        }
     }
     return count;
}
console.log(countVowels("automation"));