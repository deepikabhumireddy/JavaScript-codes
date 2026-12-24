
// ==========================================
// JAVASCRIPT FUNCTIONS PRACTICE - 15 PROGRAMS
// ==========================================


// 1. Create a function to add two numbers
function add(a, b) {
    return a + b;
}
console.log("1. Addition:", add(10, 20));


// 2. Function to check even or odd
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log("2. Even/Odd:", checkEvenOdd(7));


// 3. Function to find the largest of three numbers
function largest(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }
}
console.log("3. Largest:", largest(10, 25, 15));


// 4. Function to calculate factorial
function factorial(num) {
    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact *= i;
    }

    return fact;
}
console.log("4. Factorial:", factorial(5));


// 5. Function to check prime number
function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}
console.log("5. Prime:", isPrime(17));


// 6. Function to reverse a string
function reverseString(str) {
    let result = "";

    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }

    return result;
}
console.log("6. Reverse:", reverseString("javascript"));


// 7. Function to check palindrome
function isPalindrome(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return str === reversed;
}
console.log("7. Palindrome:", isPalindrome("madam"));


// 8. Function to find sum of array elements
function arraySum(arr) {
    let sum = 0;

    for (let num of arr) {
        sum += num;
    }

    return sum;
}
console.log("8. Array sum:", arraySum([10, 20, 30, 40]));


// 9. Function to find maximum element in an array
function findMax(arr) {
    if (arr.length === 0) return undefined;

    let max = arr[0];

    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }

    return max;
}
console.log("9. Maximum:", findMax([12, 45, 7, 89, 23]));


// 10. Function to count vowels in a string
function countVowels(str) {
    let count = 0;

    for (let ch of str.toLowerCase()) {
        if ("aeiou".includes(ch)) {
            count++;
        }
    }

    return count;
}
console.log("10. Vowels:", countVowels("javascript"));


// 11. Arrow function to calculate square
const square = (num) => num * num;

console.log("11. Square:", square(5));


// 12. Function with default parameters
function greet(name = "Student") {
    return "Hello " + name + "!";
}

console.log("12. Greeting:", greet());
console.log("12. Greeting:", greet("Deepika"));


// 13. Recursive function to calculate factorial
function recursiveFactorial(num) {
    if (num <= 1) {
        return 1;
    }

    return num * recursiveFactorial(num - 1);
}

console.log("13. Recursive factorial:", recursiveFactorial(5));


// 14. Higher-order function using callback
function calculate(a, b, operation) {
    return operation(a, b);
}

function multiply(a, b) {
    return a * b;
}

function subtract(a, b) {
    return a - b;
}

console.log("14. Multiplication:", calculate(5, 4, multiply));
console.log("14. Subtraction:", calculate(10, 4, subtract));


// 15. Function to find Fibonacci series
function fibonacci(n) {
    let result = [];
    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        result.push(a);

        let next = a + b;
        a = b;
        b = next;
    }

    return result;
}

console.log("15. Fibonacci:", fibonacci(10));


// ==========================================
// END OF FUNCTION PRACTICE
// ==========================================
