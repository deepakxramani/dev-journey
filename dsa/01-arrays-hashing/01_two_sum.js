// Problem: Two Sum (Brute Force Approach)
// Time: O(n)   Space: O(n)
// My mistake: added indexes instead of values
// Revise: 27 Dec 2026, 7 Jan 2027

// const nums = [9, 7, 2, 1, 6];
// let target = 15;
// function twoSum(nums, target) {
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] == target) {
//         return [i, j];
//       }
//     }
//   }
// }

// console.log(twoSum(nums, target));

// Problem: Two Sum (Optimal Approach)
// Idea: save seen numbers in a Map
// Time: O(n)   Space: O(n)
// My mistake: added indexes instead of values
// Revise: 29 Dec 2026, 7 Jan 2027

const nums = [9, 7, 2, 1, 6];
let target = 8;
function twoSumFast(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];

    if (seen.has(need)) {
      return [seen.get(need), i];
    } else seen.set(nums[i], i);
  }
}

console.log(twoSumFast(nums, target));

//! Version	                    Time	        Extra space	                Status
//^ Brute force (two loops)	    O(n²)	        O(1)	                    ✅ Solved
//^ Map (one loop)	            O(n)	        O(n)	                    ✅ Solved

//! Brute force compares all pairs, giving O(n²) time and O(1) space.
//! The hash map gives O(1) average lookup, so one pass is O(n) time, using O(n) space.
