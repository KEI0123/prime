// エラトステネスの篩で 10^5 までの素数リストを作成
const sieveLimit = 100000;
const smallPrimes = [];
const isPrimeArray = Array(sieveLimit + 1).fill(true);

function initializeSieve() {
    isPrimeArray[0] = isPrimeArray[1] = false;
    for (let i = 2; i <= sieveLimit; i++) {
        if (isPrimeArray[i]) {
            smallPrimes.push(i);
            for (let j = i * i; j <= sieveLimit; j += i) {
                isPrimeArray[j] = false;
            }
        }
    }
}

// Miller-Rabin 素数判定法
function millerRabin(n, iterations = 5) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    if (isPrimeArray[n]) return true;

    let d = n - 1;
    while (d % 2 === 0) {
        d /= 2;
    }

    for (let i = 0; i < iterations; i++) {
        let a = 2 + Math.floor(Math.random() * (n - 3));
        let x = BigInt(a) ** BigInt(d) % BigInt(n);
        if (x === 1n || x === BigInt(n - 1)) continue;

        let isComposite = true;
        let tempD = d;
        while (tempD !== n - 1) {
            x = (x * x) % BigInt(n);
            tempD *= 2;
            if (x === 1n) return false;
            if (x === BigInt(n - 1)) {
                isComposite = false;
                break;
            }
        }
        if (isComposite) return false;
    }
    return true;
}

// 最適化した素数判定関数
function isPrime(n) {
    if (n < sieveLimit) return isPrimeArray[n];

    for (let p of smallPrimes) {
        if (n % p === 0) return false;
    }
    return millerRabin(n);
}

// DFSを用いた順列生成
function dfs(nums, path, k, result) {
    if (path.length === k) {
        let num = path.reduce((acc, digit) => acc * Math.pow(10, String(digit).length) + digit, 0);
        let remainingNums = nums.filter(n => !path.includes(n));
        result.push({ num, remainingNums });
        return;
    }

    for (let i = 0; i < nums.length; ++i) {
        let nextNums = nums.slice(0, i).concat(nums.slice(i + 1));
        dfs(nextNums, [...path, nums[i]], k, result);
    }
}

// 残りの数字で作れる素数を判定
function canMakePrime(remainingNums) {
    let remainingPermutations = findPermutations(remainingNums, remainingNums.length);
    return remainingPermutations.some(isPrime);
}

// 順列を取得する関数
function findPermutations(nums, k) {
    let result = [];
    dfs(nums, [], k, result);
    return result.map(entry => entry.num);
}

// 順列を生成し、素数のみ表示
function generatePermutations() {
    let numsInput = document.getElementById("numbers").value;
    let nums = numsInput.split(",").map(num => parseInt(num.trim())).filter(num => !isNaN(num));
    let choose = parseInt(document.getElementById("choose").value);
    let checkRemainder = document.getElementById("checkRemainder").checked; // チェックボックスの状態を取得

    if (isNaN(choose) || choose <= 0 || choose > nums.length) {
        alert("有効な選択数を入力してください。");
        return;
    }

    let permutations = [];
    dfs(nums, [], choose, permutations);

    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";
    let fragment = document.createDocumentFragment();

    permutations.forEach(({ num, remainingNums }) => {
        if (isPrime(num)) {
            let resultElement = document.createElement("div");
            resultElement.classList.add("result-item");

            // 余りの数の素数判定をするかどうかチェックボックスで決定
            if (checkRemainder && canMakePrime(remainingNums)) {
                resultElement.classList.add("result-item-three");
            }

            resultElement.textContent = num;
            fragment.appendChild(resultElement);
        }
    });

    resultsDiv.appendChild(fragment);
}

// 初期化
initializeSieve();
