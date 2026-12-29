// Problem: Two Sum (Brute Force Approach)
// Idea: save seen numbers in a Map
// Time: O(n)   Space: O(n)
// My mistake: added indexes instead of values
// Revise: 27 Dec, 7 Jan

const nums = [9, 7, 2, 1, 6];
let target = 15;
function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] == target) {
        return [i, j];
      }
    }
  }
}

console.log(twoSum(nums, target));
