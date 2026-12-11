// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"


function reverse_word(string) {  
  let reverse = "";
  for (let i = string.length - 1; i >= 0; i--) {
    reverse = reverse + string[i];
  }
  return reverse;
}
console.log(reverse_word("javascript"));
















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false


function Palindrome(string) {
  let reverse = "";

  for (let i = string.length - 1; i >= 0; i--) {
    reverse += string[i];
  }

  if (reverse === string) {
    return true;
  } else {
    return false;
  }
}
console.log(Palindrome("madam"));
console.log(Palindrome("hello"));



















// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9


function Max(arr) {
  let max = arr[0];

  for (let i = 0; i <= arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(Max([1, 5, 3, 9, 2]));
console.log(Max([2, 20, 4, 6]));
















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120


function factorial(number) {
  let z = 1;
  for (let i = 1; i <= number; i++) {
    z = z * i;
  }
  return z;
}
console.log(factorial(7));


















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  for (let i = 2; i < num; i++) {
    if (num % i == 0) {
      return false;
    }
  }
  return true;
}
console.log(isPrime(7));
console.log(isPrime(10));


















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        arr[j] = "deleted";
      }
    }
  }
  let result = [];
  let index = 0
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== "deleted") {
     result[index] = arr[i]
     index++
    }
  }

  return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5, 6, 6, 1, 3]));















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissing(arr) {
for (let num = 1; num <= arr.length + 1; num++) {
let found = false;
for (let i = 0; i < arr.length; i++) {
if (arr[i] == num) {
found = true;
break;
}
}
if (!found) {
return num;
}
}
}
console.log(findMissing([1, 2, 3, 5, 6, 8]))

















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function capitalizeWords(str) {
  let result = str[0].toUpperCase();
  for (let i = 1; i < str.length; i++) {
    if (str[i] === " ") {
      result = result + " " + str[i + 1].toUpperCase();
      i++;
    } else {
      result = result + str[i];
    }
  }
  return result;
}
console.log(capitalizeWords("hello world from javascript"));


















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false


function isAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }
  let arr2 = [];
  for (let i = 0; i < str2.length; i++) {
    arr2[i] = str2[i];
  }
  for (let i = 0; i < str1.length; i++) {
    let found = false;

    for (let j = 0; j < arr2.length; j++) {
      if (str1[i] === arr2[j]) {
        arr2[j] = "deleted"; 
        found = true;
        break;
      }
    }
    if (!found) {
      return false;
 }
  }
  return true;
}
console.log(isAnagram("listen", "silent")); 
console.log(isAnagram("hello", "world"));  



















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]


function chunkArray(arr, size) {
  let result = [];
  for (let i = 0; i < arr.length; i = i + size) {
    let chunk = [];
    for (let j = 0; j < size; j++) {
      if (i + j < arr.length) {
        chunk[j] = arr[i + j];
      }
    }

    result[i / size] = chunk;
  }

  return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8, 9], 3));



















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPair(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [arr[i], arr[j]];
      }
    }
  }

  return [];
}

console.log(findPair([10, 5, 2, 7, 8, 3], 10));


















// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotate(arr, r) {
  let result = [];
  let index = 0;
  for (let i = r; i < arr.length; i++) {
    result[index] = arr[i];
    index++;
  }
  for (let i = 0; i < r; i++) {
    result[index] = arr[i];
    index++;
  }
  return result;
}

console.log(rotate([1, 2, 3, 4, 5], 3)); 


















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]


function findIntersection(arr1, arr2) {
  let result = [];
  let index = 0;
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
      result[index] = arr1[i];
       index++;
       break;
      }
    }
  }

  return result;
}
console.log(findIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6]));

















// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }


function count(str) {
  let counts={};

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (counts[char]) {
      counts[char]++;
    } else {
      counts[char] = 1;
    }
  }
  return counts;
}

console.log(count("hello"));

















// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]


function flattenArray(arr) {
  let count = 1;
  while (count > 0) {
    count = 0;
    let result = [];
    let index = 0;

    for (let i = 0; i < arr.length; i++) {
      if (arr[i].length) {
        count++;
        for (let j = 0; j < arr[i].length; j++) {
          result[index] = arr[i][j];
          index++;
        }
      } else {
        result[index] = arr[i];
        index++;
      }
    }
    arr = result;
  }
  return arr;
}
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));

















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"


function findLongestWord(str) {
  let word = "";
  let longest = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      word = word + str[i];
    }

    if (str[i] === " " || i === str.length - 1) {
      if (word.length > longest.length) {
        longest = word;
      }
      word = "";
    }
  }

  return longest;
}

console.log(findLongestWord("The quick brown fox jumped over the lazy dog"));

















// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'


function frequent(arr) {
  let max = 0;
  let result;
  for (let i = 0; i < arr.length; i++) {
    let count = 0;

    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
     }
    }
    if (count > max) {
      max = count;
      result = arr[i];
    }
  }
  return result;
}
console.log(frequent([1, 2, 3, 2, 2, 4, 5, 2]));
console.log(frequent(['a', 'b', 'c', 'a', 'b', 'a']));

















// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortByAge(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j].age > arr[j + 1].age) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }

  return arr;
}

console.log(
  sortByAge([
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 15 },
  ])
);



















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)


function NonRepeating(str) {
  for (let i = 0; i < str.length; i++) {
    let count = 0;

    for (let j = 0; j < str.length; j++) {
      if (str[i] === str[j]) {
        count++;
      }
    }
    if (count === 1) {
      return str[i];
    }
  }

  return null;
}

console.log(NonRepeating("swiss"));
console.log(NonRepeating("aabbcc"));
















// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]


function symmetricDifference(arr1, arr2) {
  let result = [];
  let index = 0;

  for (let i = 0; i < arr1.length; i++) {
    let count = 0;
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        count++;
      }
    }
    if (count === 0) {
      result[index] = arr1[i];
      index++;
    }
  }
  for (let i = 0; i < arr2.length; i++) {
    let count = 0;
    for (let j = 0; j < arr1.length; j++) {
      if (arr2[i] === arr1[j]) {
        count++;
      }
    }
    if (count === 0) {
      result[index] = arr2[i];
      index++;
    }
  }

  return result;
}

console.log(symmetricDifference([1, 2, 3], [3, 4, 5]));