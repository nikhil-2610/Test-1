/**
12.  Email Validation  [7 Marks] 

Write a function isValidEmail(email: string): boolean that returns true only if the email contains @ and a dot (.) after @. 

Example:  isValidEmail("test@example.com")  →  true   |   isValidEmail("testexample.com")  →  false 
 */

function isValidEmail(email : string) : boolean {
    return email.endsWith("@.com");
}
console.log(isValidEmail("test@example.com"));