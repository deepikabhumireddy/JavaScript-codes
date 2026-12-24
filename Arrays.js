
// ==========================================
// JAVASCRIPT ARRAY PRACTICE - 30 PROGRAMS
// ==========================================


// 1. Print all elements of an array
let arr1 = [10, 20, 30, 40, 50];

for (let i = 0; i < arr1.length; i++) {
    console.log("1.", arr1[i]);
}


// 2. Find the sum of all elements
let arr2 = [10, 20, 30, 40, 50];
let sum2 = 0;

for (let i = 0; i < arr2.length; i++) {
    sum2 += arr2[i];
}

console.log("2. Sum:", sum2);


// 3. Find the average of array elements
let arr3 = [10, 20, 30, 40, 50];
let sum3 = 0;

for (let num of arr3) {
    sum3 += num;
}

console.log("3. Average:", sum3 / arr3.length);


// 4. Find the largest element
let arr4 = [12, 45, 7, 89, 23];
let max4 = arr4[0];

for (let num of arr4) {
    if (num > max4) {
        max4 = num;
    }
}

console.log("4. Largest:", max4);


// 5. Find the smallest element
let arr5 = [12, 45, 7, 89, 23];
let min5 = arr5[0];

for (let num of arr5) {
    if (num < min5) {
        min5 = num;
    }
}

console.log("5. Smallest:", min5);


// 6. Reverse an array without using reverse()
let arr6 = [1, 2, 3, 4, 5];
let reverse6 = [];

for (let i = arr6.length - 1; i >= 0; i--) {
    reverse6.push(arr6[i]);
}

console.log("6. Reverse:", reverse6);


// 7. Count even and odd numbers
let arr7 = [1, 2, 3, 4, 5, 6, 7, 8];
let even7 = 0;
let odd7 = 0;

for (let num of arr7) {
    if (num % 2 === 0) even7++;
    else odd7++;
}

console.log("7. Even:", even7, "Odd:", odd7);


// 8. Find even numbers
let arr8 = [1, 2, 3, 4, 5, 6, 7, 8];
let evenNumbers8 = [];

for (let num of arr8) {
    if (num % 2 === 0) {
        evenNumbers8.push(num);
    }
}

console.log("8. Even numbers:", evenNumbers8);


// 9. Find odd numbers
let arr9 = [1, 2, 3, 4, 5, 6, 7, 8];
let oddNumbers9 = [];

for (let num of arr9) {
    if (num % 2 !== 0) {
        oddNumbers9.push(num);
    }
}

console.log("9. Odd numbers:", oddNumbers9);


// 10. Search for an element
let arr10 = [10, 20, 30, 40, 50];
let target10 = 30;
let found10 = false;

for (let num of arr10) {
    if (num === target10) {
        found10 = true;
        break;
    }
}

console.log("10. Element found:", found10);


// 11. Find the second largest element
let arr11 = [10, 40, 20, 80, 60];
let largest11 = -Infinity;
let second11 = -Infinity;

for (let num of arr11) {
    if (num > largest11) {
        second11 = largest11;
        largest11 = num;
    } else if (num > second11 && num !== largest11) {
        second11 = num;
    }
}

console.log(
    "11. Second largest:",
    second11 === -Infinity ? "Not found" : second11
);


// 12. Remove duplicate elements
let arr12 = [1, 2, 2, 3, 4, 4, 5];
let unique12 = [];

for (let num of arr12) {
    if (!unique12.includes(num)) {
        unique12.push(num);
    }
}

console.log("12. Unique elements:", unique12);


// 13. Find duplicate elements
let arr13 = [1, 2, 3, 2, 4, 5, 3, 6];
let duplicates13 = [];

for (let i = 0; i < arr13.length; i++) {
    for (let j = i + 1; j < arr13.length; j++) {
        if (arr13[i] === arr13[j] &&
            !duplicates13.includes(arr13[i])) {
            duplicates13.push(arr13[i]);
        }
    }
}

console.log("13. Duplicates:", duplicates13);


// 14. Find the frequency of each element
let arr14 = [1, 2, 2, 3, 3, 3, 4];
let frequency14 = {};

for (let num of arr14) {
    frequency14[num] = (frequency14[num] || 0) + 1;
}

console.log("14. Frequency:", frequency14);


// 15. Sort array in ascending order without sort()
let arr15 = [5, 2, 8, 1, 3];

for (let i = 0; i < arr15.length; i++) {
    for (let j = 0; j < arr15.length - i - 1; j++) {
        if (arr15[j] > arr15[j + 1]) {
            let temp = arr15[j];
            arr15[j] = arr15[j + 1];
            arr15[j + 1] = temp;
        }
    }
}

console.log("15. Ascending:", arr15);


// 16. Sort array in descending order without sort()
let arr16 = [5, 2, 8, 1, 3];

for (let i = 0; i < arr16.length; i++) {
    for (let j = 0; j < arr16.length - i - 1; j++) {
        if (arr16[j] < arr16[j + 1]) {
            let temp = arr16[j];
            arr16[j] = arr16[j + 1];
            arr16[j + 1] = temp;
        }
    }
}

console.log("16. Descending:", arr16);


// 17. Merge two arrays
let arr17a = [1, 2, 3];
let arr17b = [4, 5, 6];

let merged17 = [];

for (let num of arr17a) merged17.push(num);
for (let num of arr17b) merged17.push(num);

console.log("17. Merged:", merged17);


// 18. Find common elements between two arrays
let arr18a = [1, 2, 3, 4, 5];
let arr18b = [3, 4, 5, 6, 7];
let common18 = [];

for (let num of arr18a) {
    if (arr18b.includes(num) && !common18.includes(num)) {
        common18.push(num);
    }
}

console.log("18. Common elements:", common18);


// 19. Move all zeros to the end
let arr19 = [0, 1, 0, 3, 12];
let result19 = [];

for (let num of arr19) {
    if (num !== 0) result19.push(num);
}

while (result19.length < arr19.length) {
    result19.push(0);
}

console.log("19. Move zeros:", result19);


// 20. Rotate array one position to the right
let arr20 = [1, 2, 3, 4, 5];
let rotated20 = [];

rotated20.push(arr20[arr20.length - 1]);

for (let i = 0; i < arr20.length - 1; i++) {
    rotated20.push(arr20[i]);
}

console.log("20. Right rotation:", rotated20);


// 21. Find the missing number from 1 to N
let arr21 = [1, 2, 3, 5, 6];
let n21 = 6;
let expected21 = n21 * (n21 + 1) / 2;
let actual21 = 0;

for (let num of arr21) {
    actual21 += num;
}

console.log("21. Missing number:", expected21 - actual21);


// 22. Find the pair with a given sum
let arr22 = [2, 7, 11, 15];
let target22 = 9;
let pairs22 = [];

for (let i = 0; i < arr22.length; i++) {
    for (let j = i + 1; j < arr22.length; j++) {
        if (arr22[i] + arr22[j] === target22) {
            pairs22.push([arr22[i], arr22[j]]);
        }
    }
}

console.log("22. Pairs:", pairs22);


// 23. Find the intersection of two arrays
let arr23a = [1, 2, 2, 3, 4];
let arr23b = [2, 2, 4, 5];
let intersection23 = [];

for (let num of arr23a) {
    if (arr23b.includes(num) &&
        intersection23.filter(x => x === num).length <
        Math.min(
            arr23a.filter(x => x === num).length,
            arr23b.filter(x => x === num).length
        )) {
        intersection23.push(num);
    }
}

console.log("23. Intersection:", intersection23);


// 24. Find the maximum difference between two elements
// Buy first, sell later: find maximum arr[j] - arr[i]
let arr24 = [7, 1, 5, 3, 6, 4];
let min24 = arr24[0];
let maxProfit24 = -Infinity;

for (let i = 1; i < arr24.length; i++) {
    maxProfit24 = Math.max(maxProfit24, arr24[i] - min24);
    min24 = Math.min(min24, arr24[i]);
}

console.log("24. Maximum difference:", maxProfit24);


// 25. Check whether an array is sorted
let arr25 = [1, 2, 3, 4, 5];
let sorted25 = true;

for (let i = 0; i < arr25.length - 1; i++) {
    if (arr25[i] > arr25[i + 1]) {
        sorted25 = false;
        break;
    }
}

console.log("25. Is sorted:", sorted25);


// 26. Find the longest consecutive sequence
let arr26 = [100, 4, 200, 1, 3, 2];
let set26 = new Set(arr26);
let longest26 = 0;

for (let num of set26) {
    if (!set26.has(num - 1)) {
        let current = num;
        let length = 1;

        while (set26.has(current + 1)) {
            current++;
            length++;
        }

        longest26 = Math.max(longest26, length);
    }
}

console.log("26. Longest consecutive length:", longest26);


// 27. Find the product of all elements except self
let arr27 = [1, 2, 3, 4];
let result27 = [];

for (let i = 0; i < arr27.length; i++) {
    let product = 1;

    for (let j = 0; j < arr27.length; j++) {
        if (i !== j) {
            product *= arr27[j];
        }
    }

    result27.push(product);
}

console.log("27. Product except self:", result27);


// 28. Find the maximum subarray sum (Kadane's algorithm)
let arr28 = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
let current28 = arr28[0];
let maxSum28 = arr28[0];

for (let i = 1; i < arr28.length; i++) {
    current28 = Math.max(arr28[i], current28 + arr28[i]);
    maxSum28 = Math.max(maxSum28, current28);
}

console.log("28. Maximum subarray sum:", maxSum28);


// 29. Flatten a nested array (one level)
let arr29 = [1, [2, 3], [4, 5], 6];
let result29 = [];

for (let item of arr29) {
    if (Array.isArray(item)) {
        for (let value of item) {
            result29.push(value);
        }
    } else {
        result29.push(item);
    }
}

console.log("29. Flatten array:", result29);


// 30. Find the majority element
// An element occurring more than n/2 times
let arr30 = [2, 2, 1, 2, 3, 2, 2];
let candidate30 = null;
let count30 = 0;

for (let num of arr30) {
    if (count30 === 0) {
        candidate30 = num;
    }

    count30 += num === candidate30 ? 1 : -1;
}

let occurrences30 = arr30.filter(x => x === candidate30).length;

console.log(
    "30. Majority element:",
    occurrences30 > arr30.length / 2 ? candidate30 : "No majority element"
);


// ==========================================
// END OF ARRAY PRACTICE
// ==========================================
