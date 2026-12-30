function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

function getPerfectPower(num) {
  const maxExp = Math.floor(Math.log2(num));
  for (let exp = maxExp; exp >= 2; exp--) {
    const base = Math.round(Math.pow(num, 1 / exp));
    if (base >= 2 && base <= 35 && Math.pow(base, exp) === num) {
      return Array(exp).fill(base);
    }
  }
  return null;
}

function getDivisors(num) {
  const small = [];
  const large = [];
  const limit = Math.floor(Math.sqrt(num));
  for (let i = 2; i <= limit; i++) {
    if (num % i === 0) {
      small.push(i);
      if (i !== num / i) {
        large.push(num / i);
      }
    }
  }
  return small.concat(large.reverse());
}

export function getBalancedFactors(num) {
  if (num <= 1) return [num];

  const power = getPerfectPower(num);
  if (power) return power;

  const divisors = getDivisors(num);
  if (divisors.length === 0) return [num]; // num is prime

  function findSquarestTuple(target, k) {
    let bestTuple = null;
    let minSpread = Infinity;

    function backtrack(rem, count, startIndex, current) {
      if (count === 1) {
        const minFactor = startIndex > 0 ? divisors[startIndex] : 2;
        if (rem >= minFactor) {
          const spread = rem - current[0];
          if (spread < minSpread) {
            minSpread = spread;
            bestTuple = [...current, rem];
          }
        }
        return;
      }

      if (current.length > 0) {
        const minPossibleMax = Math.ceil(Math.pow(rem, 1 / count));
        if (minPossibleMax - current[0] >= minSpread) return;
      }

      const maxFactor = Math.floor(Math.pow(rem, 1 / count) + 1e-9);

      for (let idx = startIndex; idx < divisors.length; idx++) {
        const factor = divisors[idx];
        if (factor > maxFactor) break;

        if (rem % factor === 0) {
          current.push(factor);
          backtrack(rem / factor, count - 1, idx, current);
          current.pop();
        }
      }
    }

    backtrack(target, k, 0, []);
    return bestTuple;
  }

  let k = 2;
  let prevTuple = null;

  while (true) {
    const tuple = findSquarestTuple(num, k);

    if (!tuple) {
      return prevTuple || [num];
    }

    const needsFurtherSplitting = tuple.some(factor => factor > 35 && !isPrime(factor));
    if (!needsFurtherSplitting) {
      return tuple;
    }

    prevTuple = tuple;
    k++;
  }
}