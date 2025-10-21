function firstRepeatingElement(nums) {
    let n = nums.length;

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (nums[i] === nums[j]) {
                return nums[i];
            }
        }
    }
    return -1;
}

function main() {
    let nums = [10, 5, 3, 4, 3, 5, 6];

    let ans = firstRepeatingElement(nums);

    console.log(ans);
}
main();
