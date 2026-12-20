

// JAVASCRIPT STRING EXERCISES 

// 1. Lowercase Name
function lowerName(name) {
    return name.toLowerCase();
}
console.log("1.", lowerName("ZEESHAN"));


// 2. Uppercase Shouting
function shouting(text) {
    return text.toUpperCase();
}
console.log("2.", shouting("hello"));


// 3. Count Characters
function countCharacters(text) {
    return text.length;
}
console.log("3.", countCharacters("Hello World"));


// 4. First Character
function firstCharacter(text) {
    return text.charAt(0);
}
console.log("4.", firstCharacter("JavaScript"));


// 5. Last Character
function lastCharacter(text) {
    return text.charAt(text.length - 1);
}
console.log("5.", lastCharacter("JavaScript"));


// 6. Find Position of Word
function findApple(sentence) {
    return sentence.indexOf("apple");
}
console.log("6.", findApple("I like apple juice"));


// 7. Extract First Word
function firstWord(sentence) {
    let position = sentence.indexOf(" ");
    return position === -1 ? sentence : sentence.slice(0, position);
}
console.log("7.", firstWord("Hello World JavaScript"));


// 8. Replace a Word
function replaceWord(sentence) {
    return sentence.replace("bad", "good");
}
console.log("8.", replaceWord("This is a bad day"));


// 9. Replace All Vowels
function replaceVowels(text) {
    return text.replaceAll(/[aeiou]/gi, "*");
}
console.log("9.", replaceVowels("Hello World"));


// 10. Split Sentence into Words
function splitSentence(sentence) {
    return sentence.split(" ");
}
console.log("10.", splitSentence("I love JavaScript"));


// 11. Capitalize First Letter
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}
console.log("11.", capitalize("javascript"));


// 12. Find Second Word
function secondWord(sentence) {
    return sentence.trim().split(/\s+/)[1] || "";
}
console.log("12.", secondWord("I love coding"));


// 13. Censor a Word
function censorWord(sentence) {
    return sentence.replaceAll("dumb", "****");
}
console.log("13.", censorWord("That was dumb and very dumb"));


// 14. Count Words in Sentence
function countWords(sentence) {
    return sentence.trim() ? sentence.trim().split(/\s+/).length : 0;
}
console.log("14.", countWords("I love JavaScript programming"));


// 15. Check if Word Exists
function checkWord(sentence) {
    return sentence.indexOf("cat") !== -1;
}
console.log("15.", checkWord("I have a cat"));


// 16. Extract Domain from Email
function getDomain(email) {
    return email.slice(email.indexOf("@") + 1);
}
console.log("16.", getDomain("john@gmail.com"));


// 17. Reverse Words in Sentence
function reverseWords(sentence) {
    return sentence.split(" ").reverse().join(" ");
}
console.log("17.", reverseWords("I love JavaScript"));


// 18. Check Palindrome (Basic)
function isPalindrome(word) {
    let text = word.toLowerCase();
    return text === text.split("").reverse().join("");
}
console.log("18.", isPalindrome("Madam"));


// 19. Count Vowels
function countVowels(text) {
    let count = 0;
    let vowels = "aeiou";

    for (let i = 0; i < text.length; i++) {
        if (vowels.includes(text.charAt(i).toLowerCase())) {
            count++;
        }
    }
    return count;
}
console.log("19.", countVowels("Hello World"));


// 20. Alternate Case Converter
function alternateCase(text) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        result += i % 2 === 0
            ? text.charAt(i).toUpperCase()
            : text.charAt(i).toLowerCase();
    }
    return result;
}
console.log("20.", alternateCase("hello"));


// 21. Title Casing a Sentence
function titleCase(sentence) {
    return sentence.toLowerCase().split(" ").map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
}
console.log("21.", titleCase("i love javascript programming"));


// 22. Remove Duplicate Words
function removeDuplicates(sentence) {
    let words = sentence.split(/\s+/);
    let result = [];
    let seen = [];

    for (let word of words) {
        if (!seen.includes(word.toLowerCase())) {
            seen.push(word.toLowerCase());
            result.push(word);
        }
    }
    return result.join(" ");
}
console.log("22.", removeDuplicates("Hello hello World JavaScript"));


// 23. Mask Email Address
function maskEmail(email) {
    let parts = email.split("@");

    if (parts.length !== 2) return "Invalid email";

    return parts[0].charAt(0) + "***@" + parts[1];
}
console.log("23.", maskEmail("john.doe@example.com"));


// 24. Find Most Frequent Word
function mostFrequentWord(paragraph) {
    let words = paragraph.toLowerCase().match(/[a-z0-9]+/g) || [];
    let frequency = {};
    let maxCount = 0;
    let result = "";

    for (let word of words) {
        frequency[word] = (frequency[word] || 0) + 1;

        if (frequency[word] > maxCount) {
            maxCount = frequency[word];
            result = word;
        }
    }
    return result;
}
console.log("24.", mostFrequentWord("apple banana apple orange apple banana"));


// 25. Abbreviate a Full Name
function abbreviateName(fullName) {
    return fullName.trim().split(/\s+/)
        .map(name => name.charAt(0).toUpperCase() + ".")
        .join("");
}
console.log("25.", abbreviateName("John Ronald Reuel Tolkien"));


// 26. Check if Anagram
function isAnagram(str1, str2) {
    let first = str1.toLowerCase().replace(/\s/g, "").split("").sort().join("");
    let second = str2.toLowerCase().replace(/\s/g, "").split("").sort().join("");

    return first === second;
}
console.log("26.", isAnagram("listen", "silent"));


// 27. Find All Word Positions
function findPositions(sentence, word) {
    let positions = [];
    let regex = new RegExp(
        `\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
        "gi"
    );

    let match;
    while ((match = regex.exec(sentence)) !== null) {
        positions.push(match.index);
    }
    return positions;
}
console.log("27.", findPositions("cat and dog and cat", "cat"));


// 28. Reverse Each Word
function reverseEachWord(sentence) {
    return sentence.split(" ")
        .map(word => word.split("").reverse().join(""))
        .join(" ");
}
console.log("28.", reverseEachWord("Hello World"));


// 29. Smart Word Wrap
function wordWrap(sentence, limit) {
    let words = sentence.split(/\s+/);
    let lines = [];
    let currentLine = "";

    for (let word of words) {
        if (currentLine === "") {
            currentLine = word;
        } else if ((currentLine + " " + word).length <= limit) {
            currentLine += " " + word;
        } else {
            lines.push(currentLine);
            currentLine = word;
        }
    }

    if (currentLine !== "") lines.push(currentLine);

    return lines.join("\n");
}
console.log("29.", wordWrap("I love learning JavaScript programming", 12));


// 30. Find Longest Word
function longestWord(sentence) {
    let words = sentence.split(/\s+/);
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}
console.log("30.", longestWord("I love JavaScript programming"));


// 31. Censor Multiple Bad Words
function censorMultiple(paragraph, badWords) {
    for (let word of badWords) {
        let regex = new RegExp(
            `\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
            "gi"
        );
        paragraph = paragraph.replaceAll(regex, "***");
    }
    return paragraph;
}
console.log("31.", censorMultiple("This is bad and ugly weather", ["bad", "ugly"]));


// 32. Detect Repeated Characters
function repeatedCharacters(text) {
    let result = [];
    let counts = {};

    for (let char of text.toLowerCase()) {
        if (char === " ") continue;
        counts[char] = (counts[char] || 0) + 1;
    }

    for (let char in counts) {
        if (counts[char] > 1) result.push(char);
    }
    return result;
}
console.log("32.", repeatedCharacters("programming"));


// 33. Compress Repeating Characters
function compressString(text) {
    let result = "";
    let count = 1;

    for (let i = 0; i < text.length; i++) {
        if (text.charAt(i) === text.charAt(i + 1)) {
            count++;
        } else {
            result += text.charAt(i) + count;
            count = 1;
        }
    }
    return result;
}
console.log("33.", compressString("aaabbbcc"));


// 34. Check Password Strength
function checkPassword(password) {
    let hasLength = password.length >= 8;
    let hasNumber = /[0-9]/.test(password);
    let hasUppercase = /[A-Z]/.test(password);
    let hasLowercase = /[a-z]/.test(password);

    return hasLength && hasNumber && hasUppercase && hasLowercase;
}
console.log("34.", checkPassword("Hello123"));


// 35. Extract Hashtags
function extractHashtags(post) {
    return post.match(/#[a-zA-Z0-9_]+/g) || [];
}
console.log("35.", extractHashtags("I love #JavaScript and #Coding"));


// 36. CamelCase Converter
function camelCase(sentence) {
    let words = sentence.toLowerCase().trim().split(/\s+/);

    return words.map((word, index) => {
        if (index === 0) return word;
        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join("");
}
console.log("36.", camelCase("make this camel case"));


// 37. Parse CSV Line
function parseCSV(csv) {
    return csv.split(",");
}
console.log("37.", parseCSV("name,age,email"));


// 38. Custom Split Without Using split()
function customSplit(text) {
    let result = [];
    let word = "";

    for (let i = 0; i < text.length; i++) {
        if (text.charAt(i) === " ") {
            if (word !== "") {
                result.push(word);
                word = "";
            }
        } else {
            word += text.charAt(i);
        }
    }

    if (word !== "") result.push(word);

    return result;
}
console.log("38.", customSplit("I love JavaScript"));


// 39. Format Phone Number
function formatPhone(number) {
    if (!/^\d{10}$/.test(number)) {
        return "Invalid phone number";
    }

    return "(" + number.slice(0, 3) + ") " +
        number.slice(3, 6) + "-" + number.slice(6);
}
console.log("39.", formatPhone("1234567890"));


// 40. Detect Palindromes in Sentence
function findPalindromes(sentence) {
    let words = sentence.toLowerCase().match(/[a-z0-9]+/g) || [];
    let result = [];

    for (let word of words) {
        let reversed = word.split("").reverse().join("");

        if (word === reversed && word.length >= 3) {
            result.push(word);
        }
    }
    return result;
}
console.log("40.", findPalindromes("madam is at civic center"));


// ==========================================
// ALL 40 EXERCISES COMPLETED
// ==========================================
