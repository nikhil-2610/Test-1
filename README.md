# Test-1
Automation Testing Test - 1

SECTION A — Multiple Choice Questions 

15 Marks 

Choose the correct answer for each question.  (1 mark each) 

 

1.  What is the type of NaN in TypeScript?  [1 Mark] 

a)  NaN 

b)  number 

c)  undefined 

d)  object 

 

2.  What is the difference between any and unknown in TypeScript?  [1 Mark] 

a)  Both are the same 

b)  any is safer than unknown 

c)  unknown is safer — it requires type-checking before use 

d)  There is no difference at runtime 

 

3.  What will the following print?  [1 Mark] 

console.log(typeof null); 

a)  null 

b)  undefined 

c)  object 

d)  number 

 

4.  What does the === operator check?  [1 Mark] 

a)  Only value 

b)  Only type 

c)  Both value and type 

d)  Neither value nor type 

 

5.  What is a Promise in TypeScript?  [1 Mark] 

a)  A loop construct 

b)  A conditional statement 

c)  An object representing a value that will be available in the future 

d)  A special type of variable 

 

6.  Which loop is most commonly used to iterate over arrays?  [1 Mark] 

a)  while 

b)  do-while 

c)  for...of 

d)  if 

 

7.  What is a Tuple in TypeScript?  [1 Mark] 

a)  A dynamic array that can hold any types 

b)  A fixed-length array with known types at each position 

c)  An object type 

d)  A special function 

 

8.  What does undefined mean in TypeScript?  [1 Mark] 

a)  A value explicitly assigned by the user 

b)  A variable that has been declared but not yet assigned a value 

c)  Same as null 

d)  A numeric type 

 

9.  What will the following output?  [1 Mark] 

console.log(2 + "2"); 

a)  4 

b)  "22" 

c)  Error 

d)  undefined 

 

10.  What is the rest parameter syntax in TypeScript?  [1 Mark] 

a)  args[] 

b)  ...args 

c)  *args 

d)  params 

 

11.  What is the correct arrow function syntax?  [1 Mark] 

a)  function => {} 

b)  () => {} 

c)  => function 

d)  None of the above 

 

12.  What does the async keyword represent?  [1 Mark] 

a)  Blocking/synchronous execution 

b)  Non-blocking execution — the function returns a Promise 

c)  A loop 

d)  A conditional 

 

13.  Which of the following correctly declares an interface in TypeScript?  [1 Mark] 

A)  interface User { name: string; age: number; } 

B)  type User = { name: string, age: number } 

C)  class User { name: string; } 

D)  let User = interface { name: string; } 

a)  A only 

b)  A and B 

c)  C only 

d)  D only 

 

14.  Which method converts a string to a number in TypeScript?  [1 Mark] 

a)  toString() 

b)  Number() 

c)  parseBool() 

d)  convert() 

 

15.  What will [1, 2, 3].length return?  [1 Mark] 

a)  2 

b)  3 

c)  undefined 

d)  Error 

 

SECTION B — Programming Questions 

60 Marks 

 

Easy  —  Attempt ANY 3  (5 marks each) 

 

1.  Check Even or Odd  [5 Marks] 

Write a function isEvenOrOdd(n: number): string that returns "Even" or "Odd". 

Example:  isEvenOrOdd(4)  →  "Even"   |   isEvenOrOdd(7)  →  "Odd" 

 

2.  Reverse a String  [5 Marks] 

Write a function reverseString(str: string): string that reverses the given string. 

Example:  reverseString("playwright")  →  "thgirwyalp" 

 

3.  Count Vowels  [5 Marks] 

Write a function countVowels(str: string): number that counts vowels (a, e, i, o, u) in a string. 

Example:  countVowels("automation")  →  6 

 

4.  Largest Number in Array  [5 Marks] 

Write a function findLargest(nums: number[]): number that returns the largest number. 

Example:  findLargest([10, 5, 25])  →  25 

 

5.  Factors of a Number  [5 Marks] 

Write a function getFactors(n: number): number[] that returns all factors of n. 

Example:  getFactors(10)  →  [1, 2, 5, 10] 

 

Medium  —  Attempt ANY 4  (7 marks each) 

 

6.  Palindrome Check  [7 Marks] 

Write a function isPalindrome(str: string): boolean that returns true if the string reads the same forwards and backwards. 

Example:  isPalindrome("madam")  →  true   |   isPalindrome("hello")  →  false 

 

7.  Remove Duplicates  [7 Marks] 

Write a function removeDuplicates(arr: number[]): number[] that returns the array without duplicate values. 

Example:  removeDuplicates([1, 2, 2, 3, 3])  →  [1, 2, 3] 

 

8.  Capitalize Each Word  [7 Marks] 

Write a function capitalizeWords(str: string): string that capitalizes the first letter of every word. 

Example:  capitalizeWords("hello world")  →  "Hello World" 

 

9.  Character Frequency  [7 Marks] 

Write a function charFrequency(str: string): object that returns how many times each character appears. 

Example:  charFrequency("aab")  →  { a: 2, b: 1 } 

 

10.  Second Largest Number  [7 Marks] 

Write a function secondLargest(nums: number[]): number that returns the second largest unique number. 

Example:  secondLargest([10, 20, 5])  →  10 

 

11.  Sum Using Rest Parameters  [7 Marks] 

Write a function sumAll(...nums: number[]): number that accepts any number of arguments and returns their sum. 

Example:  sumAll(1, 2, 3, 4)  →  10   |   sumAll(5, 10)  →  15 

 

12.  Email Validation  [7 Marks] 

Write a function isValidEmail(email: string): boolean that returns true only if the email contains @ and a dot (.) after @. 

Example:  isValidEmail("test@example.com")  →  true   |   isValidEmail("testexample.com")  →  false 

 

Hard  —  Attempt ANY 3  (5 marks each) 

 

13.  First Non-Repeating Character  [5 Marks] 

Write a function firstUnique(str: string): string that returns the first character that does not repeat. 

Example:  firstUnique("aabbc")  →  "c"   |   firstUnique("abcd")  →  "a" 

 

14.  Flatten a Nested Array  [5 Marks] 

Write a function flattenArray(arr: any[]): number[] that flattens a one-level nested array. 

Example:  flattenArray([1, [2, 3], 4])  →  [1, 2, 3, 4] 

 

15.  Group Words by Length  [5 Marks] 

Write a function groupByLength(words: string[]): object that groups words by their character length. 

Example:  groupByLength(["hi", "cat", "dog", "go"])  →  { 2: ["hi", "go"], 3: ["cat", "dog"] } 

 

16.  Longest Word in a Sentence  [5 Marks] 

Write a function longestWord(sentence: string): string that returns the longest word in the given sentence. 

Example:  longestWord("I love TypeScript")  →  "TypeScript" 

 

17.  Multi-User Login Validation  [5 Marks] 

You are given an array of user objects with username and password. Write a function login(users, username, password) that returns "Login Successful" if the credentials match any user, otherwise returns "Invalid Credentials". 

const users = [ 

  { username: "admin",   password: "1234" }, 

  { username: "trainer", password: "abcd" } 

]; 

Example:  login(users, "admin", "1234")  →  "Login Successful" 

          login(users, "admin", "wrong")  →  "Invalid Credentials" 

 

18.  Async Function with Delay  [5 Marks] 

Write an async function delayedMessage(message: string, ms: number): Promise<void> that prints the message after waiting ms milliseconds. Use setTimeout wrapped in a Promise. 

Example:  await delayedMessage("Hello!", 2000)  →  prints "Hello!" after 2 seconds 

 

BONUS — Extra Credit  (Attempt if time permits) 

+2 Marks 

 

19.  URL Validation  [2 Marks] 

Write a function isValidURL(url: string): boolean that returns true only if the URL starts with http:// or https:// AND contains .com. 

Example:  isValidURL("https://google.com")  →  true 

          isValidURL("ftp://google.com")   →  false 

          isValidURL("https://google.org")  →  false 

 

All the best!  Write clean code and think before you type. 
