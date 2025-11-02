function findLongestWordLength(str) {
    let arrWords = str.split(" ");
    let longestLength = 0;
  
    for(let word of arrWords) {
      if(word.length > longestLength) {
        longestLength = word.length;
      }
    }
    return longestLength;
  }
  
  findLongestWordLength("The quick brown fox jumped over the lazy dog");