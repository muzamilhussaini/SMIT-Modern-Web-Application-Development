# JavaScript Lecture 32 Notes

## 1. JavaScript Strings

Strings store text. They can use double quotes, single quotes, or template literals.

```javascript
let firstName = "Aisha";
let lastName = 'Khan';
let fullName = `${firstName} ${lastName}`;
```

### Important String Properties and Methods

| Method or property | Purpose | Example |
|---|---|---|
| `.length` | Gets the number of characters | `"hello".length // 5` |
| `.charAt(index)` | Gets a character at an index | `"hello".charAt(0) // "h"` |
| `.indexOf(text)` | Finds the first position of text | `"cat dog".indexOf("dog") // 4` |
| `.slice(start, end)` | Extracts part of a string | `"hello".slice(0, 2) // "he"` |
| `.replace(old, new)` | Replaces the first match | `"bad bad".replace("bad", "good")` |
| `.replaceAll(old, new)` | Replaces every match | `"bad bad".replaceAll("bad", "good")` |
| `.split(separator)` | Converts text into an array | `"a b c".split(" ") // ["a","b","c"]` |
| `.toLowerCase()` | Converts to lowercase | `"HELLO".toLowerCase() // "hello"` |
| `.toUpperCase()` | Converts to uppercase | `"hello".toUpperCase() // "HELLO"` |
| `.trim()` | Removes spaces from both ends | `"  hello  ".trim() // "hello"` |

### String Examples

```javascript
// Convert a name to lowercase
function lowercaseName(name) {
  return name.toLowerCase();
}

// Get the first and last characters
let word = "JavaScript";
console.log(word.charAt(0));
console.log(word.charAt(word.length - 1));

// Find and extract text
let sentence = "I like apple pie";
let index = sentence.indexOf("apple");
let firstWord = sentence.slice(0, sentence.indexOf(" "));

// Replace text
console.log("This is bad.".replace("bad", "good"));
console.log("a e i o u".replaceAll(" ", "-"));

// Split and join
let words = "Learn JavaScript strings".split(" ");
console.log(words);
console.log(words.reverse().join(" "));

// Capitalize the first letter
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
```

### Useful String Patterns

```javascript
// Count words
function countWords(sentence) {
  return sentence.trim().split(/\s+/).length;
}

// Count vowels
function countVowels(text) {
  let count = 0;
  text = text.toLowerCase();

  for (let i = 0; i < text.length; i++) {
    if ("aeiou".includes(text.charAt(i))) {
      count++;
    }
  }
  return count;
}

// Check a palindrome
function isPalindrome(word) {
  word = word.toLowerCase();
  let reversed = word.split("").reverse().join("");
  return word === reversed;
}

// Extract the email domain
function getEmailDomain(email) {
  return email.slice(email.indexOf("@") + 1);
}

// Create a title-cased sentence
function titleCase(sentence) {
  return sentence
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
```

### String Practice Problems

1. Lowercase Name
2. Uppercase Shouting
3. Count Characters
4. Return the first character with `charAt()`
5. Return the last character using `charAt()` and `length`
6. Find `"apple"` in a sentence using `indexOf()`
7. Extract the first word using `slice()` and `indexOf()`
8. Replace `"bad"` with `"good"`
9. Replace all vowels with `"*"`
10. Split a sentence into words
11. Capitalize only the first letter
12. Return the second word
13. Censor `"dumb"` by replacing it with `"****"`
14. Count words using `split()` and `length`
15. Check whether a word exists using `indexOf()`
16. Extract the domain from an email
17. Reverse the words in a sentence
18. Check whether a word is a palindrome
19. Count vowels
20. Convert text to alternating case
21. Convert a sentence to title case
22. Remove duplicate words without regard to case
23. Mask an email address
24. Find the most frequent word
25. Abbreviate a full name
26. Check whether two strings are anagrams
27. Find all positions of a word
28. Reverse each word individually
29. Wrap text without splitting words
30. Find the longest word
31. Censor multiple bad words
32. Detect repeated characters
33. Compress repeating characters, such as `"aaabbbcc"` to `"a3b3c2"`
34. Check password strength
35. Extract hashtags
36. Convert a sentence to camel case
37. Parse a CSV line
38. Split a string by spaces without using `split()`
39. Format a 10-digit phone number
40. Return palindromic words from a sentence

---

## 2. JavaScript Numbers

JavaScript uses the `number` type for integers and decimal values.

```javascript
let integer = 42;
let decimal = 3.14159;
let negative = -10;
```

### Common Number and Math Methods

| Method | Purpose | Example |
|---|---|---|
| `Math.round(x)` | Rounds to the nearest integer | `Math.round(4.7) // 5` |
| `Math.ceil(x)` | Rounds up | `Math.ceil(5.3) // 6` |
| `Math.floor(x)` | Rounds down | `Math.floor(8.9) // 8` |
| `Math.random()` | Returns a decimal from `0` up to but not including `1` | `Math.random()` |
| `parseInt(text)` | Converts text to an integer | `parseInt("42") // 42` |
| `parseFloat(text)` | Converts text to a decimal number | `parseFloat("3.14159") // 3.14159` |
| `Number.isNaN(value)` | Checks whether a value is `NaN` | `Number.isNaN(NaN) // true` |

### Rounding Examples

```javascript
console.log(Math.round(4.7)); // 5
console.log(Math.ceil(5.3));  // 6
console.log(Math.floor(8.9)); // 8

console.log(Math.round(36.6)); // 37
console.log(Math.ceil(9.25));  // 10
```

### Converting Strings to Numbers

```javascript
let integer = parseInt("42");
let decimal = parseFloat("3.14159");
let total = integer + decimal;

console.log(total); // 45.14159
```

Use `parseInt()` for whole numbers and `parseFloat()` for decimals.

### Random Number Examples

```javascript
// A random decimal from 0 up to 1
console.log(Math.random());

// A random integer from 0 through 9
let zeroToNine = Math.floor(Math.random() * 10);

// A random integer from 1 through 100
let oneToHundred = Math.floor(Math.random() * 100) + 1;

// A random integer within an inclusive range
function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomInteger(5, 10));
```

### Practical Number Examples

```javascript
// Six-sided dice
function rollDice() {
  return randomInteger(1, 6);
}

// Coin toss
function coinToss() {
  return Math.random() < 0.5 ? "Heads" : "Tails";
}

// Round all prices
let prices = [5.5, 7.3, 8.8, 10.3, 14.6];
let roundedPrices = prices.map(price => Math.round(price));

// Check whether parsed input is valid
function isValidInteger(input) {
  let value = parseInt(input);
  return !Number.isNaN(value);
}

// Extract a number from text
let text = "Total: 45.90 USD";
let amount = parseFloat(text.match(/\d+(?:\.\d+)?/)?.[0]);
console.log(amount); // 45.9

// Round to the nearest 0.5
function roundToHalf(number) {
  return Math.round(number * 2) / 2;
}

console.log(roundToHalf(4.3)); // 4.5
console.log(roundToHalf(4.1)); // 4
```

### Number Practice Problems

1. Round `4.7` using `Math.round()`
2. Round `5.3` up using `Math.ceil()`
3. Round `8.9` down using `Math.floor()`
4. Generate a random decimal from `0` to `1`
5. Generate a random integer from `0` through `9`
6. Generate a random integer from `1` through `100`
7. Convert `"42"` to an integer
8. Convert `"3.14159"` to a decimal
9. Read a form input, round it, and display the result
10. Simulate a six-sided dice roll
11. Round a temperature value
12. Round a `$9.25` price up to `$10`
13. Parse `"10"` and `"5.5"` and add them
14. Generate a random even number from `2` through `20`
15. Check whether a parsed value is valid and not `NaN`
16. Round every price in an array
17. Simulate a coin toss
18. Create a function that returns a random integer between a minimum and maximum, inclusively
19. Extract `45.90` from `"Total: 45.90 USD"`
20. Round a decimal to the nearest `0.5`

## Key Summary

- Strings hold text and provide methods for searching, extracting, changing, and splitting text.
- Indexes start at `0`.
- `Math.round()` rounds to the nearest integer.
- `Math.ceil()` rounds up and `Math.floor()` rounds down.
- `Math.random()` is decimal and ranges from `0` up to, but not including, `1`.
- `parseInt()` converts text to an integer.
- `parseFloat()` converts text to a decimal number.

## Conclusion

In this lecture, we learned how JavaScript strings and numbers are created, converted, and manipulated. String methods help us search, format, replace, split, and combine text, while number and `Math` methods help us round values, generate random numbers, convert numeric strings, and perform calculations. Practicing these concepts through small examples and problems builds a strong foundation for handling user input and text in JavaScript applications.
