//* 1. Search an element in an array and return its index. If the element is not found, return -1.

// function searchElement(array, target) {
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] == target) {
//       return i;
//     }
//   }
//   return -1;
// }

// let arr = [4, 9, 0, 10, 7, 8];

// console.log(searchElement(arr, 7));
// console.log(searchElement(arr, 90));

//^ -----------------------------------------------------------------------------------

//* 2. Write a function that returns the number of negative numbers in an array.

// function searchNegativeNumbers(arr) {
//   let count = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < 0) {
//       count++;
//     }
//   }
//   return count;
// }

// let arr2 = [-9, 9, 6, -5, 1, -3, 2, -5];

// let result = searchNegativeNumbers(arr2);
// console.log(result);

//^ -----------------------------------------------------------------------------------

//* 3. Write a function that returns the largest number in an array.

// function findLargest(arr) {
//   let MAX = -Infinity; // or let MAX = arr[0]; // Initialize MAX with the first element of the array
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > MAX) {
//       MAX = arr[i];
//     }
//   }
//   return MAX;
// }

// let arr = [4, 7, 2, 0, 18, 9, 14, 6, -3, 1, 5, -20];

// let result = findLargest(arr);
// console.log(result);

//! My mistake: initialized MAX with 0, which fails for arrays with all negative numbers.
//! It should be initialized with -Infinity or the first element of the array.

//^ -----------------------------------------------------------------------------------

//* 4. Write a function that returns the smallest number in an array.

function findSmallest(arr) {
  let MIN = Infinity; // or let MIN = arr[0]; // Initialize MIN with the first element of the array
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < MIN) {
      MIN = arr[i];
    }
  }
  return MIN;
}

let arr = [9, 7, 6, 3, 1, 19, -12, 23];
let result = findSmallest(arr);
console.log(result);

// - First iteration:  9 < Infinity → MIN = 9
// - Second iteration: 7 < 9 → MIN = 7
// - Third iteration:  6 < 7 → MIN = 6
// - Fourth iteration: 3 < 6 → MIN = 3
// - Fifth iteration:  1 < 3 → MIN = 1
// - Sixth iteration: 19 < 1 → false, MIN stays 1
// - Seventh iteration: -12 < 1 → MIN = -12
// Key concept: MIN gets updated whenever a smaller number is found.

// Think of it as keeping a record of the smallest number found so far.

// Remember:
// - MIN = 0 → Not safe because the smallest number might be positive.
// - MIN = Infinity → Safe for non-empty arrays containing numbers.
// - MIN = arr[0] → Also safe for non-empty arrays.

//! My mistake: initialized MIN with 0, which fails for arrays with all positive numbers.
//! It should be initialized with Infinity or the first element of the array.
