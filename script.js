// DFS to generate permutations
function dfs(nums, used, path, k, result) {
    if (path.length === k) {
        let num = 0;
        for (let digit of path) {
            let digitLength = (digit >= 10) ? 100 : 10;  // 2 digits = 100 times, 1 digit = 10 times
            num = num * digitLength + digit;
        }
        result.push(num);
        return;
    }

    for (let i = 0; i < nums.length; ++i) {
        if (!used[i]) {
            used[i] = true;
            path.push(nums[i]);
            dfs(nums, used, path, k, result);
            path.pop();
            used[i] = false;
        }
    }
}

// Function to find permutations
function findPermutations(nums, k) {
    let result = [];
    let path = [];
    let used = new Array(nums.length).fill(false);
    dfs(nums, used, path, k, result);
    return result;
}

// Function to check if a number is prime
function isPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;

    let sqrtNum = Math.sqrt(num);
    for (let i = 3; i <= sqrtNum; i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

// Function to generate permutations and check primes
function generatePermutations() {
    // Get user inputs
    let numsInput = document.getElementById("numbers").value;
    let nums = numsInput.split(",").map(num => parseInt(num.trim()));
    let choose = parseInt(document.getElementById("choose").value);

    // Find permutations
    let permutations = findPermutations(nums, choose);
    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";  // Clear previous results

    // Display results
    permutations.forEach(num => {
        if (isPrime(num)) {
            let resultElement = document.createElement("div");
            resultElement.classList.add("result-item");
            resultElement.textContent = num;  // 素数のみを表示
            resultsDiv.appendChild(resultElement);
        }
    });
}
