import {
  namesZar,
  namesZallMap,
  affixesZar,
  powerSuffixes,
  squareSuffixes,
  vowels,
  trailingPrimeRules,
  contractionRules
} from './numberData.js';

export function staticName(n) {
  if (n <= namesZar.length) {
    return namesZar[n - 1];
  }
  return namesZallMap[n] || `[${n}]`;
}

function formatTrailingPrime(val, prevBase) {
  const rule = trailingPrimeRules[val];
  if (rule) {
    if (rule.after && rule.after[prevBase]) return rule.after[prevBase];
    if (rule.default) return rule.default;
  }
  return staticName(val);
}

function combineAffix(leftBase, rightStr) {
  if (!rightStr) return '';
  const fc = rightStr.charAt(0);
  const isV = vowels.has(fc);

  const rule = contractionRules[leftBase];
  if (rule) {
    if (rule.exact && rule.exact[rightStr]) return rule.exact[rightStr];
    if (rule.charMap && rule.charMap[fc]) return rule.charMap[fc] + rightStr;
    if (rule.vowelPrefix && isV) return rule.vowelPrefix + rightStr;
    if (rule.consonantPrefix && !isV) return rule.consonantPrefix + rightStr;
    if (rule.defaultPrefix) return rule.defaultPrefix + rightStr;
  }

  if (leftBase > affixesZar.length) {
    return staticName(leftBase) + rightStr;
  }
  const prefix = affixesZar[leftBase - 1][isV ? 1 : 0];
  return prefix + rightStr;
}

export function nameFactors(factors) {
  if (!factors || factors.length === 0) return '';
  if (factors.length === 1) return staticName(factors[0]);

  const counts = {};
  for (const f of factors) {
    counts[f] = (counts[f] || 0) + 1;
  }

  let merged = true;
  while (merged) {
    merged = false;
    for (const baseStr of Object.keys(counts)) {
      const base = Number(baseStr);
      const count = counts[base];
      const sqVal = base * base;
      if (count >= 2 && sqVal <= 35) {
        const numSq = Math.floor(count / 2);
        const rem = count % 2;
        if (rem === 0) {
          delete counts[base];
        } else {
          counts[base] = rem;
        }
        counts[sqVal] = (counts[sqVal] || 0) + numSq;
        merged = true;
      }
    }
  }

  const uniqueBases = Object.keys(counts).map(Number);
  if (uniqueBases.length === 1) {
    const onlyBase = uniqueBases[0];
    const exp = counts[onlyBase];
    if (exp === 1) return staticName(onlyBase);
    const powerSuffix = powerSuffixes[exp - 1] || `[^${exp}]`;
    return combineAffix(onlyBase, powerSuffix);
  }

  const processed = [];
  for (const [baseStr, count] of Object.entries(counts)) {
    const base = Number(baseStr);
    if (count >= 2) {
      const numSq = Math.floor(count / 2);
      const rem = count % 2;
      for (let s = 0; s < numSq; s++) {
        processed.push({ value: base * base, squareRoot: base });
      }
      if (rem === 1) {
        processed.push({ value: base, squareRoot: null });
      }
    } else {
      processed.push({ value: base, squareRoot: null });
    }
  }

  processed.sort((a, b) => a.value - b.value);

  let currentStr = '';
  for (let i = processed.length - 1; i >= 0; i--) {
    const { value, squareRoot } = processed[i];
    const isLast = i === processed.length - 1;
    const prevBase = i > 0 ? processed[i - 1].value : null;

    if (squareRoot !== null) {
      const sqStr = squareSuffixes[squareRoot - 1] || `[${squareRoot}^2]`;
      currentStr = sqStr + currentStr;
    } else if (isLast) {
      if (value === 11 && [4, 10].includes(prevBase)) {
        currentStr = 'blev';
      } else if (value > affixesZar.length) {
        currentStr = formatTrailingPrime(value, prevBase);
      } else {
        currentStr = affixesZar[value - 1][2];
      }
    } else {
      currentStr = combineAffix(value, currentStr);
    }
  }

  return currentStr;
}