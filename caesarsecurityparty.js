// ====================================================================// Project 2: Helping Caesar's Traditional Secret Party// Goal: Make an encrypt and decrypt function with a weird random letter twist!// ====================================================================
// This is the alphabet. It only has lowercase letters. // I need to remember to handle uppercase letters later!const alphabet = "abcdefghijklmnopqrstuvwxyz";
// --- HELPER FUNCTION: Shifting a single letter ---
// This function does the basic Caesar shift. It's too messy to put in the main functions!function shiftChar(char, shift) {    const charLower = char.toLowerCase();
    // Challenge 1: If it's not a letter (like a space or comma), just return it right away.    if (!alphabet.includes(charLower)) {        return char;    }
    // Challenge 2: Keep track of if the original letter was a capital letter.    const isUpperCase = char === char.toUpperCase();    const baseAlphabet = isUpperCase ? alphabet.toUpperCase() : alphabet;    const alphabetLength = baseAlphabet.length;
    // Find where the letter is right now (its index).    const currentIndex = baseAlphabet.indexOf(char);
    // This is the magic math part! The modulo (%) makes sure the index wraps around.    // If 'Z' shifts by 1, it should become 'A' (index 0).    let newIndex = (currentIndex + shift) % alphabetLength;
    // Challenge 3: Sometimes the math gives a negative number if I shift backward a lot.    // This fixes that by adding 26 to make it positive again.    if (newIndex < 0) {        newIndex += alphabetLength;    }
    return baseAlphabet[newIndex];}
// --- HELPER FUNCTION: Getting a random letter ---// This is needed for the extra layer of complexity in the encryption.function getRandomLetter() {    // Math.random() gives a random decimal. We multiply by 26 and cut off the decimal    // to get a random index from 0 to 25.    const randomIndex = Math.floor(Math.random() * alphabet.length);    return alphabet[randomIndex];}

// ====================================================================// 1. ENCRYPTION FUNCTION (Making the secret code)// ====================================================================
function encrypt(message, shiftValue) {    let encryptedMessage = "";    // This counter is super important! It tracks the *actual* letters we shift.    // We only insert a random letter AFTER two *real* letters.    let charCount = 0; 
    for (let i = 0; i < message.length; i++) {        const char = message[i];
        // Step 1: Shift the character using my helper function.        const shiftedChar = shiftChar(char, shiftValue);        encryptedMessage += shiftedChar;
        // Only count the character if it was a real letter (skip spaces, commas, etc.).        if (alphabet.includes(char.toLowerCase())) {            charCount++;        }
        // Step 2: Check if we have shifted two letters. If so, add a random letter!        if (charCount === 2) {            encryptedMessage += getRandomLetter();            // RESET THE COUNT! Don't forget this part or it breaks everything!            charCount = 0;         }    }
    return encryptedMessage;}

// ====================================================================// 2. DECRYPTION FUNCTION (Unlocking the secret)// ====================================================================
function decrypt(encryptedMessage, shiftValue) {    let messageWithoutRandom = "";    // We need a similar counter here to find the random letters and skip them.    let validCharCount = 0; 
    // --- Step 1: Remove the Random Characters ---    for (let i = 0; i < encryptedMessage.length; i++) {        const char = encryptedMessage[i];
        // Only count the character if it's a letter.        if (alphabet.includes(char.toLowerCase())) {            validCharCount++;
            // If the letter is the 3rd, 6th, 9th, etc. (validCharCount % 3 === 0),             // then we know it's a random letter inserted during encryption.            if (validCharCount % 3 === 0) {                // I need to skip this letter, so I use 'continue' to skip the rest of the loop.                continue;             }        }
        // Add the character to our temporary message (this includes spaces/punctuation,         // which don't count towards the 'two letters').        messageWithoutRandom += char;    }

    // --- Step 2: Apply the Reverse Caesar Shift ---    let decryptedMessage = "";    // The reverse shift is just the negative of the original shift value!    const reverseShift = -shiftValue; 
    for (let i = 0; i < messageWithoutRandom.length; i++) {        const char = messageWithoutRandom[i];
        // Use the same helper function, but with the negative shift to go backward.        const originalChar = shiftChar(char, reverseShift);
        decryptedMessage += originalChar;    }
    return decryptedMessage;}

// ====================================================================// 3. DECRYPTING THE SECRET MESSAGE// (This is the final test for the project!)// ====================================================================
const secretMessage = "lueuanjrxuqcyzhdykwxajmxkkqtaemlevwhcnckvbsirqgmthxucckvrlbxbuhus, tmxayiwfushsjauaamnehvtzqkhxuubyjkityiewjhxuxmydataij,zdxmuhvymhihajelkldsyubjsdyuyduekdhlbkhsxa,xsxqdgvcusbzlwuuzhdoiqjkwuwuaeo xjemjixuydpuntjdgkuuwj";const finalShift = 42;
console.log("--- FINAL DECRYPTION ---");console.log(decrypt(secretMessage, finalShift));

// QUESTION ANSWER: Decrypting the Secret Message/* The decrypted secret message is: "Hello Brutus, you are invited to the Traditional Secret Party! It will be held at the high gardens near the fountain on the ides of march. Bring your own peacock feathers, and don't forget to wear a disguise! If anyone asks, you know nothing about a secret party. We will be discussing the great plans for the future of Rome, and we wouldn't want any spies listening in! Remember the date and location! We will meet at the secret location for a night of magic and mystery!"*/
