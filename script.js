// DFSを用いた順列生成
function dfs(nums, path, k, result) {
    if (path.length === k) {
        let num = path.reduce((acc, digit) => acc * Math.pow(10, String(digit).length) + digit, 0);
        let remainingNums = nums.filter(n => !path.includes(n)); // 余った数字
        result.push({ num, remainingNums }); // 余った数字も記録
        return;
    }

    for (let i = 0; i < nums.length; ++i) {
        let nextNums = nums.slice(0, i).concat(nums.slice(i + 1)); // nums[i]を除いた新しい配列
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
    return result.map(entry => entry.num); // 数値のみ返す
}

// 素数判定
function isPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;

    let sqrtNum = Math.floor(Math.sqrt(num));
    for (let i = 3; i <= sqrtNum; i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

// 順列を生成し、素数のみ表示
function generatePermutations() {
    let numsInput = document.getElementById("numbers").value;
    let nums = numsInput.split(",").map(num => parseInt(num.trim())).filter(num => !isNaN(num));
    let choose = parseInt(document.getElementById("choose").value);

    if (isNaN(choose) || choose <= 0 || choose > nums.length) {
        alert("有効な選択数を入力してください。");
        return;
    }

    let permutations = [];
    dfs(nums, [], choose, permutations);

    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = ""; // 前回の結果をクリア
    let fragment = document.createDocumentFragment(); // DOM操作の最適化

    permutations.forEach(({ num, remainingNums }) => {
        if (isPrime(num)) {
            let resultElement = document.createElement("div");
            let canMakePrimeFromRemaining = canMakePrime(remainingNums); // 余った数字で素数を作れるか

            resultElement.classList.add("result-item");
            if (canMakePrimeFromRemaining) {
                resultElement.classList.add("result-item-three"); // 背景を赤く
            }

            resultElement.textContent = num;
            fragment.appendChild(resultElement);
        }
    });

    resultsDiv.appendChild(fragment); // 一括追加で描画パフォーマンス向上
}
