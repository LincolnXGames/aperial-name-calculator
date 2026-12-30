const namesZar = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'abb',
  'bleven',
  'cad',
  'deck',
  'eil',
  'flen',
  'goln',
  'heven',
  'ide',
  'jull',
  'kwen',
  'len',
  'monze',
  'neem',
  'oure',
  'pent',
  'quole',
  'rode',
  'sann',
  'toff',
  'unbe',
  'vill',
  'wate',
  'xeng',
  'yire',
  'zar',
];

const namesZallMap = {
  37: 'agen',
  41: 'blume',
  43: 'cill',
  47: 'doss',
  53: 'enul',
  59: 'flore',
  61: 'garon',
  67: 'hass',
  71: 'icale',
  73: 'lescan',
  79: 'mite',
  83: 'nave',
  89: 'ocre',
  97: 'pang',
  101: 'rifen',
  103: 'sobal',
  107: 'tinck',
  109: 'upe',
  113: 'vinn',
  127: 'zall',
  131: 'pall',
  137: 'junn',
  139: 'vest',
  149: 'astre',
  151: 'hebb',
  157: 'ires',
  163: 'flaw',
  167: 'mett',
  173: 'hygie',
  179: 'parthe',
  181: 'vitte',
  191: 'eger',
  193: 'iren',
  197: 'euno',
  199: 'syche',
  211: 'thete',
  223: 'melpo',
  227: 'fare',
  229: 'massle',
  233: 'lutte',
  239: 'kallie',
  241: 'thale',
  251: 'teme',
  257: 'phoce',
  263: 'pross',
  269: 'eute',
  271: 'beln',
  277: 'amphe',
  281: 'uran',
  283: 'euph',
  293: 'pomon',
  307: 'poly',
  311: 'cire',
  313: 'leuck',
  317: 'atale',
  331: 'fide',
  337: 'lede',
  347: 'laett',
  349: 'harmo',
  353: 'daphe',
  359: 'ise',
  367: 'ariane',
  373: 'nyss',
  379: 'eunge',
  383: 'heste',
  389: 'agle',
  397: 'dorsel',
  401: 'palse',
  409: 'virg',
  419: 'neuse',
  421: 'erop',
  431: 'kalpe',
  433: 'aley',
  439: 'pany',
  443: 'melte',
  449: 'ney',
  457: 'conce',
  461: 'elpe',
  463: 'eche',
  467: 'dann',
  479: 'erat',
  487: 'auso',
  491: 'ange',
  499: 'cybe',
  503: 'maje',
  509: 'ase',
  521: 'leto',
  523: 'hepe',
  541: 'pune',
  547: 'nibe',
  557: 'fero',
  563: 'klyte',
  569: 'galte',
  571: 'eyde',
  577: 'frey',
  587: 'frig',
  593: 'dian',
  599: 'eryno',
  601: 'saph',
  607: 'terpe',
  613: 'alke',
  617: 'batre',
  619: 'klio'
};

const affixesZar = [
  // [consonant after, vowel after, suffix]
  ['', '', ''],
  ['di', 'd', ''],
  ['tri', 'tr', ''],
  ['ca', 'c', ''],
  ['ki', 'kin', ''],
  ['ex', 'ex', ''],
  ['se', 'sev', 'sev'],
  ['oti', 'ot', 'ot'],
  ['ni', 'nin', 'ine'],
  ['ab', 'ab', 'ab'],
  ['ble', 'blev', 'ble'],
  ['cad', 'cad', 'cad'],
  ['dec', 'deck', 'deck'],
  ['ei', 'eil', 'eil'],
  ['fle', 'flen', 'flen'],
  ['gol', 'goln', 'goln'],
  ['heve', 'hev', 'heff'],
  ['ide', 'id', 'ide'],
  ['jul', 'jull', 'jull'],
  ['kwe', 'kwen', 'kwen'],
  ['le', 'len', 'len'],
  ['mon', 'monz', 'monze'],
  ['nem', 'neme', 'neem'],
  ['oure', 'our', 'oure'],
  ['pent', 'pent', 'pent'],
  ['quole', 'quol', 'quole'],
  ['rode', 'rod', 'rode'],
  ['san', 'san', 'san'],
  ['toff', 'toff', 'toff'],
  ['unbe', 'unb', 'unbe'],
  ['vill', 'vill', 'vill'],
  ['wate', 'wat', 'wate'],
  ['xeng', 'xeng', 'xeng'],
  ['yire', 'yir', 'yire'],
  ['zar', 'zar', 'zar']
];

const powerSuffixes = [
  '', // 1
  'und',
  'ard',
  'eld',
  'tar',
  'mild',
  'ept',
]

const squareSuffixes = [
  '',
  '',
  '',
  '',
  '', // 1 - 5 blank because composites start at 36
  'sune',
  'fun',
  'tune',
  'noon',
  'bune',
  'blund',
  '', // unconfirmed yet
  'dunk',
  'lune',
]

const vowels = ['a', 'e', 'i', 'o', 'u'];

function staticName(n) {
  if (n <= namesZar.length) {
    return namesZar[n - 1];
  }
  return namesZallMap[n] || '';
}

export function nameFactors(factors) {
  if (factors.length === 1) {
    return staticName(factors[0]);
  }

  // 1. Entire array is copies of a single factor -> use powerSuffixes
  const firstFactor = factors[0];
  if (factors.every(f => f === firstFactor)) {
    const exp = factors.length;
    const powerSuffix = powerSuffixes[exp - 1] || '';
    const startsWithVowel = powerSuffix.length > 0 && vowels.includes(powerSuffix.charAt(0));

    const baseStr = firstFactor > affixesZar.length
      ? staticName(firstFactor)
      : affixesZar[firstFactor - 1][startsWithVowel ? 1 : 0];

    return baseStr + powerSuffix;
  }

  // 2. Count occurrences of each factor
  const counts = {};
  for (const f of factors) {
    counts[f] = (counts[f] || 0) + 1;
  }

  // 3. Extract squares into processed items for ANY factor with count >= 2
  const processedFactors = [];
  for (const [baseStr, count] of Object.entries(counts)) {
    const base = Number(baseStr);

    if (count >= 2) {
      const numSquares = Math.floor(count / 2);
      const remainder = count % 2;

      for (let s = 0; s < numSquares; s++) {
        processedFactors.push({ value: base * base, squareRoot: base });
      }
      if (remainder === 1) {
        processedFactors.push({ value: base, squareRoot: null });
      }
    } else {
      processedFactors.push({ value: base, squareRoot: null });
    }
  }

  // 4. Sort ascending by value
  processedFactors.sort((a, b) => a.value - b.value);

  // 5. Build name from right to left
  let parts = [];
  for (let i = processedFactors.length - 1; i >= 0; i--) {
    const { value, squareRoot } = processedFactors[i];
    const isLast = i === processedFactors.length - 1;

    if (squareRoot) {
      const customSquare = squareSuffixes[squareRoot - 1];
      if (customSquare) {
        parts.unshift(customSquare);
      } else {
        // Fallback to [vowel-affix or staticName] + 'und' (since 'und' starts with vowel 'u')
        const basePrefix = squareRoot > affixesZar.length
          ? staticName(squareRoot)
          : affixesZar[squareRoot - 1][1];
        parts.unshift(basePrefix + 'und');
      }
    } else if (value > affixesZar.length) {
      parts.unshift(staticName(value));
    } else if (isLast) {
      parts.unshift(affixesZar[value - 1][2]);
    } else {
      const startsWithVowel = parts.length > 0 && vowels.includes(parts[0].charAt(0));
      parts.unshift(affixesZar[value - 1][startsWithVowel ? 1 : 0]);
    }
  }

  return parts.join('');
}