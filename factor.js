function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

// THE function
export function getBalancedFactors(num) {
  if (num <= 1) return [num];

  function findSquarestTuple(target, k) {
    let bestTuple = null;
    let minSpread = Infinity;

    function backtrack(rem, count, minFactor, current) {
      if (count === 1) {
        if (rem >= minFactor) {
          const spread = rem - current[0]; // rem is the biggest (last) and current[0] is the smallest (first)
          if (spread < minSpread) {
            minSpread = spread;
            bestTuple = [...current, rem];
          }
        }
        return;
      }

      // k-th root
      const maxFactor = Math.floor(Math.pow(rem, 1 / count) + 1e-9);
      for (let i = minFactor; i <= maxFactor; i++) {
        if (rem % i === 0) {
          current.push(i);
          backtrack(rem / i, count - 1, i, current);
          current.pop();
        }
      }
    }

    backtrack(target, k, 2, []);
    return bestTuple;
  }

  let k = 2;
  while (true) {
    const tuple = findSquarestTuple(num, k);

    if (!tuple) {
      return findSquarestTuple(num, k - 1) || [num];
    }

    // bigger than 35 and not prime
    const needsFurtherSplitting = tuple.some(factor => factor > 35 && !isPrime(factor));

    if (!needsFurtherSplitting) {
      return tuple;
    }

    k++;
  }
}