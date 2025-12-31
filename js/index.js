// Task 1
const arr = [12, 15, 33];
arr[1] = 10;
console.log(arr);
// Task 2
const text = ["Orange", "apple", "Lemon"];
text.push("Pineapple");
console.log(text);
// Task 3
const numbersArr = [12, 45, 67, 2, 10, 9, 178];
let total = 0;
for (let i = 0; i < numbersArr.length; i++) {
    total += numbersArr[i];
}
console.log(total);
// Task 4
const fiveNumbers = [12, 2, 45, 8, 1];
for (let i = 0; i < fiveNumbers.length; i++) {
    console.log(fiveNumbers[i]);
}
// Task 5
const fiveWords = ["England", "JS", "Cactus", "Ice", "Bear"];
for (let i = 0; i < fiveWords.length; i++) {
    if (fiveWords[i].length > 5) {
        console.log(fiveWords[i]);
    }
}
// Task 6
const bigArr = [12, 23, 234, 67, 788, 45, 23, 3, 122, 89];
let biggestNum = bigArr[0];
for (let i = 0; i < bigArr.length; i++) {
    if (bigArr[i] > biggestNum) {
        biggestNum = bigArr[i];
    }
}
console.log(biggestNum);
// Task 7
const numbers = [123, 12, 2, 4, 5, 78, 9, 46, 40000, 54];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(`Парні числа: ${numbers[i]}`);
    }
}