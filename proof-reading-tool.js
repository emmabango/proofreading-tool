const isPalindrome = (word) =>{
const reversedWord = word.toLowerCase().split("").reverse().join("");
return word.toLowerCase() === reversedWord; 
}
console.log(isPalindrome("Madam"));

const findPalindromeBreaks = (words) =>{
const breaks = [];
for(let i = 0; i < words.length; i++){
  if(!isPalindrome(words[i])){
breaks.push(i);
  }
}
return breaks;
}
const words = ["racecar", "hello", "level", "world", "madam"];

console.log(findPalindromeBreaks(words));

const findRepeatedPhrases = (words,phraseLength) =>{

const repeatedIndices = [];

if(phraseLength >= words.length){
  return [];
}

for(let i =0; i <= words.length - phraseLength; i++){
 const phrases = words.slice(i, i + phraseLength ).join("");
 for(let j = i + 1; j <= words.length - phraseLength; j++ ){
  const nextPhrases = words.slice(j, j+ phraseLength).join("");

   if(phrases === nextPhrases){
    if(!repeatedIndices.includes(i)){
      repeatedIndices.push(i);
    }
    if(!repeatedIndices.includes(j)){
      repeatedIndices.push(j);
    }
   }
 }
 
}
repeatedIndices.sort((a,b) => (a - b))
return repeatedIndices;
}

console.log(findRepeatedPhrases(
  ["the", "cat", "the", "cat", "the", "cat"], 2
));

const analyzeTexts = (texts,phraseLength) =>{
if(texts.length === 0){
  return [];
}
return texts.map((text) =>{
    return{
       repeatedPhrases : findRepeatedPhrases (text,phraseLength),

      palindromeBreaks:findPalindromeBreaks(text)
    };
  })
}
const texts = [
  ["level", "cat"],
  ["madam", "hello"],
  ["racecar", "world"]
];
console.log(analyzeTexts (texts,2))