//  String Algorithm Questions 

// 1. Reverse a String 
 
 function reverseString(string) {
  let result = "";
  for (let i = string.length - 1; i >= 0; i--) {
    result += string[i];
  }
  return result;
}
 
console.log(reverseString("hello"));
// ///////////////////////////////////////////////////
// 2. Count Vowels  

let str = "hello";
let count = 0;
for (let i = 0; i < str.length; i++) {
    let char = str[i];
    switch (char) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
        case 'A':
        case 'E':
        case 'I':
        case 'O':
        case 'U':
            count = count + 1;
            break;
    }
}
console.log(count); 
////////////////////////////////////////////////////////////////
function countVowels(word) {
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    switch (char) {
      case "a":
        count++;
        break;
      case "A":
        count++;
        break;
      case "e":
        count++;
        break;
      case "E":
        count++;
        break;
      case "i":
        count++;
        break;
      case "I":
        count++;
        break;
      case "u":
        count++;
        break;
      case "U":
        count++;
        break;
      case "o":
        count++;
        break;
      case "O":
        count++;
        break;
      default:
        break;
    }
  }
  return count;
}
console.log(countVowels("hello"));
// ///////////////////////////////////////////////////////////
// 3. Check Palindrome 

function isPalindrome(str) {
    const chars = str.split('');
    let reversedArray = [];
    for (let i = chars.length - 1; i >= 0; i--) {
 
        reversedArray.push(chars[i]);
    }
    const reversedStr = reversedArray.join('');
    return str === reversedStr;
}
// //////////////////////////////////////////////////////////////////
// 4. Longest Word in a Sentence 
function findLongestWord(sentence) {
  const words = sentence.split(" ");
 
  let longest = "";
 
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}
 
console.log(findLongestWord("Axsos academy is great"))

/////////////////////////////////////////////////////////////////
// String Algorithm Questions Using Switch Statements 
// 1. Convert a Letter Grade to Feedback
function gradeFeedback(grade) {
    grade = grade.toUpperCase();
    switch (grade) {
        case "A":
            return "Excellent";
        case "B":
            return "Good job";
        case "C":
            return "You passed";
        case "D":
            return "Need improvement";
        case "F":
            return "Failed";
        default:
            return "Invalid grade";
    }
}

console.log(gradeFeedback("B")); 
console.log(gradeFeedback("a")); 

////////////////////////////////////////////////////////////
// 2. Count Character Types in a String 
function countCharacters(str) {
  let counts = {
    vowels: 0,
    digits: 0,
    spaces: 0,
    others: 0,
  };
 
  const vowels = "aeiou";
 
  for (let i = 0; i < str.length; i++) {
    let char = str[i].toLowerCase();
 
    switch (true) {
      case vowels.includes(char):
        counts.vowels++;
        break;
 
      case char >= "0" && char <= "9":
        counts.digits++;
        break;
 
      case char === " ":
        counts.spaces++;
        break;
 
      default:
        counts.others++;
        break;
    }
  }
 
  return counts;
}
 
console.log(countCharacters("Hi 123!"));