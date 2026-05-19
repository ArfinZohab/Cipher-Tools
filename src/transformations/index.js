export const PLAIN_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const BRAILLE_NUMBER_SIGN = '⠼';
const BRAILLE_CAPITAL_SIGN = '⠠';

const BRAILLE_LETTERS = {
  A: '⠁',
  B: '⠃',
  C: '⠉',
  D: '⠙',
  E: '⠑',
  F: '⠋',
  G: '⠛',
  H: '⠓',
  I: '⠊',
  J: '⠚',
  K: '⠅',
  L: '⠇',
  M: '⠍',
  N: '⠝',
  O: '⠕',
  P: '⠏',
  Q: '⠟',
  R: '⠗',
  S: '⠎',
  T: '⠞',
  U: '⠥',
  V: '⠧',
  W: '⠺',
  X: '⠭',
  Y: '⠽',
  Z: '⠵',
};

const BRAILLE_DIGITS = {
  1: '⠁',
  2: '⠃',
  3: '⠉',
  4: '⠙',
  5: '⠑',
  6: '⠋',
  7: '⠛',
  8: '⠓',
  9: '⠊',
  0: '⠚',
};

const BRAILLE_PUNCTUATION = {
  ',': '⠂',
  ';': '⠆',
  ':': '⠒',
  '.': '⠲',
  '!': '⠖',
  '?': '⠦',
  "'": '⠄',
  '-': '⠤',
  '/': '⠌',
};

const REVERSE_BRAILLE_LETTERS = Object.fromEntries(
  Object.entries(BRAILLE_LETTERS).map(([letter, cell]) => [cell, letter.toLowerCase()]),
);

const REVERSE_BRAILLE_DIGITS = Object.fromEntries(
  Object.entries(BRAILLE_DIGITS).map(([digit, cell]) => [cell, digit]),
);

const REVERSE_BRAILLE_PUNCTUATION = Object.fromEntries(
  Object.entries(BRAILLE_PUNCTUATION).map(([punctuation, cell]) => [cell, punctuation]),
);

const STANDARD_GALACTIC_ALPHABET = {
  A: 'ᔑ',
  B: 'ʖ',
  C: 'ᓵ',
  D: '↸',
  E: 'ᒷ',
  F: '⎓',
  G: '⊣',
  H: '⍑',
  I: '╎',
  J: '⋮',
  K: 'ꖌ',
  L: 'ꖎ',
  M: 'ᒲ',
  N: 'リ',
  O: '𝙹',
  P: '!¡',
  Q: 'ᑑ',
  R: '∷',
  S: 'ᓭ',
  T: 'ℸ̣',
  U: '⚍',
  V: '⍊',
  W: '∴',
  X: '̇/',
  Y: '||',
  Z: '⨅',
};

const STANDARD_GALACTIC_TOKENS = Object.entries(STANDARD_GALACTIC_ALPHABET)
  .map(([letter, glyph]) => ({ glyph, letter }))
  .sort((first, second) => second.glyph.length - first.glyph.length);

const MORSE_CODE = {
  A: '.-',
  B: '-...',
  C: '-.-.',
  D: '-..',
  E: '.',
  F: '..-.',
  G: '--.',
  H: '....',
  I: '..',
  J: '.---',
  K: '-.-',
  L: '.-..',
  M: '--',
  N: '-.',
  O: '---',
  P: '.--.',
  Q: '--.-',
  R: '.-.',
  S: '...',
  T: '-',
  U: '..-',
  V: '...-',
  W: '.--',
  X: '-..-',
  Y: '-.--',
  Z: '--..',
  0: '-----',
  1: '.----',
  2: '..---',
  3: '...--',
  4: '....-',
  5: '.....',
  6: '-....',
  7: '--...',
  8: '---..',
  9: '----.',
  '.': '.-.-.-',
  ',': '--..--',
  '?': '..--..',
  "'": '.----.',
  '!': '-.-.--',
  '/': '-..-.',
  '(': '-.--.',
  ')': '-.--.-',
  '&': '.-...',
  ':': '---...',
  ';': '-.-.-.',
  '=': '-...-',
  '+': '.-.-.',
  '-': '-....-',
  _: '..--.-',
  '"': '.-..-.',
  $: '...-..-',
  '@': '.--.-.',
};

const REVERSE_MORSE_CODE = Object.fromEntries(
  Object.entries(MORSE_CODE).map(([character, code]) => [code, character]),
);

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function textToBytes(text) {
  return Array.from(textEncoder.encode(text));
}

function bytesToText(bytes) {
  return textDecoder.decode(new Uint8Array(bytes));
}

function bytesToBinaryString(bytes) {
  let result = '';

  for (let index = 0; index < bytes.length; index += 0x8000) {
    result += String.fromCharCode(...bytes.slice(index, index + 0x8000));
  }

  return result;
}

function binaryStringToBytes(value) {
  return Array.from(value, (character) => character.charCodeAt(0));
}

function tokenizeNumberInput(text) {
  return text.trim().split(/[\s,]+/).filter(Boolean);
}

function rot13(text) {
  return text.replace(/[A-Za-z]/g, (character) => {
    const baseCode = character <= 'Z' ? 65 : 97;
    const characterCode = character.charCodeAt(0);

    return String.fromCharCode(((characterCode - baseCode + 13) % 26) + baseCode);
  });
}

function normalizeShift(shift) {
  const parsedShift = Number(shift);

  if (!Number.isFinite(parsedShift)) {
    return -3;
  }

  return parsedShift;
}

function caesar(text, shift) {
  const normalizedShift = normalizeShift(shift);

  return text.replace(/[A-Za-z]/g, (character) => {
    const baseCode = character <= 'Z' ? 65 : 97;
    const characterCode = character.charCodeAt(0);
    const shiftedCode = (characterCode - baseCode + normalizedShift) % 26;

    return String.fromCharCode(((shiftedCode + 26) % 26) + baseCode);
  });
}

function modulo(value, modulus) {
  return ((value % modulus) + modulus) % modulus;
}

function greatestCommonDivisor(firstValue, secondValue) {
  let a = Math.abs(firstValue);
  let b = Math.abs(secondValue);

  while (b !== 0) {
    const nextValue = a % b;
    a = b;
    b = nextValue;
  }

  return a;
}

function normalizeInteger(value, fallback) {
  const parsedValue = Number(value);

  if (!Number.isInteger(parsedValue)) {
    return fallback;
  }

  return parsedValue;
}

function getAffineKeyError(multiplier) {
  const normalizedMultiplier = normalizeInteger(multiplier, Number.NaN);

  if (!Number.isInteger(normalizedMultiplier)) {
    return 'Affine multiplier must be a whole number.';
  }

  if (normalizedMultiplier < 1 || normalizedMultiplier > 25) {
    return 'Affine multiplier must be between 1 and 25.';
  }

  if (greatestCommonDivisor(normalizedMultiplier, 26) !== 1) {
    return 'Affine multiplier must be coprime with 26.';
  }

  return '';
}

function getAffineShiftError(shift) {
  const normalizedShift = normalizeInteger(shift, Number.NaN);

  if (!Number.isInteger(normalizedShift)) {
    return 'Affine shift must be a whole number.';
  }

  if (normalizedShift < 0 || normalizedShift > 25) {
    return 'Affine shift must be between 0 and 25.';
  }

  return '';
}

function getAffineError(options) {
  const multiplier = options.affineMultiplier ?? 5;
  const shift = options.affineShift ?? 8;

  return (
    getAffineKeyError(multiplier) || getAffineShiftError(shift)
  );
}

function getMultiplicativeInverse(value, modulus) {
  const normalizedValue = modulo(value, modulus);

  for (let inverse = 1; inverse < modulus; inverse += 1) {
    if (modulo(normalizedValue * inverse, modulus) === 1) {
      return inverse;
    }
  }

  return null;
}

function affine(text, options, shouldDecipher = false) {
  const multiplier = normalizeInteger(options.affineMultiplier, 5);
  const shift = normalizeInteger(options.affineShift, 8);

  if (getAffineError({ affineMultiplier: multiplier, affineShift: shift })) {
    return '';
  }

  const inverseMultiplier = shouldDecipher ? getMultiplicativeInverse(multiplier, 26) : null;

  return text.replace(/[A-Za-z]/g, (character) => {
    const isUppercase = character <= 'Z';
    const baseCode = isUppercase ? 65 : 97;
    const characterIndex = character.charCodeAt(0) - baseCode;
    const transformedIndex = shouldDecipher
      ? modulo(inverseMultiplier * (characterIndex - shift), 26)
      : modulo(multiplier * characterIndex + shift, 26);

    return String.fromCharCode(transformedIndex + baseCode);
  });
}

function atbash(text) {
  return text.replace(/[A-Za-z]/g, (character) => {
    const baseCode = character <= 'Z' ? 65 : 97;
    const characterIndex = character.charCodeAt(0) - baseCode;

    return String.fromCharCode(25 - characterIndex + baseCode);
  });
}

export function normalizeSubstitutionAlphabet(value = '') {
  return value.toUpperCase().replace(/[^A-Z]/g, '');
}

function hasUniqueLetters(value) {
  return new Set(value).size === value.length;
}

function getSubstitutionAlphabetError(cipherAlphabet) {
  const normalizedAlphabet = normalizeSubstitutionAlphabet(cipherAlphabet);

  if (!normalizedAlphabet) {
    return 'Enter a 26-letter cipher alphabet to use substitution.';
  }

  if (normalizedAlphabet.length !== 26) {
    return 'Cipher alphabet must contain 26 letters.';
  }

  if (!hasUniqueLetters(normalizedAlphabet)) {
    return 'Each letter A-Z must appear once.';
  }

  return '';
}

function substitute(text, cipherAlphabet, shouldDecipher = false) {
  const normalizedAlphabet = normalizeSubstitutionAlphabet(cipherAlphabet);

  if (getSubstitutionAlphabetError(normalizedAlphabet)) {
    return '';
  }

  const map = new Map();

  for (let index = 0; index < PLAIN_ALPHABET.length; index += 1) {
    const plainLetter = PLAIN_ALPHABET[index];
    const cipherLetter = normalizedAlphabet[index];

    if (shouldDecipher) {
      map.set(cipherLetter, plainLetter);
    } else {
      map.set(plainLetter, cipherLetter);
    }
  }

  return text.replace(/[A-Za-z]/g, (character) => {
    const isUppercase = character <= 'Z';
    const mappedCharacter = map.get(character.toUpperCase());

    if (!mappedCharacter) {
      return character;
    }

    return isUppercase ? mappedCharacter : mappedCharacter.toLowerCase();
  });
}

function normalizeRailFenceKey(key) {
  return normalizeInteger(key, 3);
}

function getRailFenceKeyError(key) {
  const normalizedKey = normalizeInteger(key, Number.NaN);

  if (!Number.isInteger(normalizedKey)) {
    return 'Rail Fence key must be a whole number.';
  }

  if (normalizedKey < 2) {
    return 'Rail Fence key must be 2 or greater.';
  }

  return '';
}

function getRailPattern(length, rails) {
  const pattern = [];
  let rail = 0;
  let direction = 1;

  for (let index = 0; index < length; index += 1) {
    pattern.push(rail);

    if (rail === 0) {
      direction = 1;
    } else if (rail === rails - 1) {
      direction = -1;
    }

    rail += direction;
  }

  return pattern;
}

function encodeRailFence(text, key) {
  const rails = normalizeRailFenceKey(key);

  if (getRailFenceKeyError(rails)) {
    return '';
  }

  const railValues = Array.from({ length: rails }, () => []);
  const pattern = getRailPattern(text.length, rails);

  for (let index = 0; index < text.length; index += 1) {
    railValues[pattern[index]].push(text[index]);
  }

  return railValues.flat().join('');
}

function decodeRailFence(text, key) {
  const rails = normalizeRailFenceKey(key);

  if (getRailFenceKeyError(rails)) {
    return '';
  }

  const pattern = getRailPattern(text.length, rails);
  const railLengths = Array.from({ length: rails }, () => 0);
  const railValues = Array.from({ length: rails }, () => []);
  let cursor = 0;

  for (const rail of pattern) {
    railLengths[rail] += 1;
  }

  for (let rail = 0; rail < rails; rail += 1) {
    railValues[rail] = text.slice(cursor, cursor + railLengths[rail]).split('');
    cursor += railLengths[rail];
  }

  return pattern.map((rail) => railValues[rail].shift()).join('');
}

function encodeBytes(text, radix, width) {
  return textToBytes(text)
    .map((byte) => byte.toString(radix).toUpperCase().padStart(width, '0'))
    .join(' ');
}

function decodeNumberTokens(text, radix, tokenPattern, prefixPattern = /^/) {
  const bytes = [];
  const tokens = tokenizeNumberInput(text);

  for (const token of tokens) {
    const normalizedToken = token.replace(prefixPattern, '');

    if (!tokenPattern.test(normalizedToken)) {
      return '';
    }

    const byte = Number.parseInt(normalizedToken, radix);

    if (!Number.isInteger(byte) || byte < 0 || byte > 255) {
      return '';
    }

    bytes.push(byte);
  }

  return bytesToText(bytes);
}

function encodeBinary(text) {
  return encodeBytes(text, 2, 8);
}

function decodeBinary(text) {
  const compactInput = text.replace(/[\s,]+/g, '').replace(/0b/gi, '');

  if (compactInput && /^[01]+$/.test(compactInput) && compactInput.length % 8 === 0) {
    const bytes = compactInput.match(/.{8}/g).map((token) => Number.parseInt(token, 2));
    return bytesToText(bytes);
  }

  return decodeNumberTokens(text, 2, /^[01]{1,8}$/, /^0b/i);
}

function encodeOctal(text) {
  return encodeBytes(text, 8, 3);
}

function decodeOctal(text) {
  return decodeNumberTokens(text, 8, /^[0-7]{1,3}$/, /^0o/i);
}

function encodeDecimal(text) {
  return encodeBytes(text, 10, 1);
}

function decodeDecimal(text) {
  return decodeNumberTokens(text, 10, /^\d{1,3}$/);
}

function encodeHex(text) {
  return encodeBytes(text, 16, 2);
}

function decodeHex(text) {
  const compactInput = text.replace(/0x/gi, '').replace(/[\s,]+/g, '');

  if (!compactInput) {
    return '';
  }

  if (!/^[0-9A-Fa-f]+$/.test(compactInput) || compactInput.length % 2 !== 0) {
    return '';
  }

  const bytes = compactInput.match(/.{2}/g).map((token) => Number.parseInt(token, 16));

  return bytesToText(bytes);
}

function encodeBase64(text) {
  return btoa(bytesToBinaryString(textToBytes(text)));
}

function decodeBase64(text) {
  try {
    return bytesToText(binaryStringToBytes(atob(text.replace(/\s+/g, ''))));
  } catch {
    return '';
  }
}

function encodeBase32(text) {
  const bytes = textToBytes(text);
  let bits = 0;
  let value = 0;
  let output = '';

  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;

    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }

  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }

  return output;
}

function decodeBase32(text) {
  const cleanInput = text.toUpperCase().replace(/=+$/g, '').replace(/[\s-]+/g, '');
  const bytes = [];
  let bits = 0;
  let value = 0;

  for (const character of cleanInput) {
    const characterValue = BASE32_ALPHABET.indexOf(character);

    if (characterValue === -1) {
      return '';
    }

    value = (value << 5) | characterValue;
    bits += 5;

    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }

  return bytesToText(bytes);
}

function encodeBase58(text) {
  const bytes = textToBytes(text);
  let value = 0n;
  let output = '';

  for (const byte of bytes) {
    value = (value << 8n) + BigInt(byte);
  }

  while (value > 0n) {
    const remainder = Number(value % 58n);
    output = BASE58_ALPHABET[remainder] + output;
    value /= 58n;
  }

  for (const byte of bytes) {
    if (byte !== 0) {
      break;
    }

    output = BASE58_ALPHABET[0] + output;
  }

  return output;
}

function decodeBase58(text) {
  const cleanInput = text.trim().replace(/\s+/g, '');
  let value = 0n;
  const bytes = [];

  for (const character of cleanInput) {
    const characterValue = BASE58_ALPHABET.indexOf(character);

    if (characterValue === -1) {
      return '';
    }

    value = value * 58n + BigInt(characterValue);
  }

  while (value > 0n) {
    bytes.unshift(Number(value & 255n));
    value >>= 8n;
  }

  for (const character of cleanInput) {
    if (character !== BASE58_ALPHABET[0]) {
      break;
    }

    bytes.unshift(0);
  }

  return bytesToText(bytes);
}

function encodeMorse(text) {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      Array.from(word.toUpperCase())
        .map((character) => MORSE_CODE[character] ?? character)
        .join(' '),
    )
    .join(' / ');
}

function decodeMorse(text) {
  return text
    .trim()
    .split(/\s*\/\s*/g)
    .filter(Boolean)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((code) => REVERSE_MORSE_CODE[code] ?? code)
        .join(''),
    )
    .join(' ');
}

function encodeBraille(text) {
  return Array.from(text)
    .map((character) => {
      if (/[A-Z]/.test(character)) {
        return BRAILLE_CAPITAL_SIGN + BRAILLE_LETTERS[character];
      }

      if (/[a-z]/.test(character)) {
        return BRAILLE_LETTERS[character.toUpperCase()];
      }

      if (/\d/.test(character)) {
        return BRAILLE_NUMBER_SIGN + BRAILLE_DIGITS[character];
      }

      return BRAILLE_PUNCTUATION[character] ?? character;
    })
    .join('');
}

function decodeBraille(text) {
  let shouldCapitalize = false;
  let numberMode = false;
  let output = '';

  for (const character of Array.from(text)) {
    if (character === BRAILLE_CAPITAL_SIGN) {
      shouldCapitalize = true;
      continue;
    }

    if (character === BRAILLE_NUMBER_SIGN) {
      numberMode = true;
      continue;
    }

    if (/\s/.test(character)) {
      numberMode = false;
      shouldCapitalize = false;
      output += character;
      continue;
    }

    if (numberMode && REVERSE_BRAILLE_DIGITS[character]) {
      output += REVERSE_BRAILLE_DIGITS[character];
      continue;
    }

    numberMode = false;

    const decodedLetter = REVERSE_BRAILLE_LETTERS[character];

    if (decodedLetter) {
      output += shouldCapitalize ? decodedLetter.toUpperCase() : decodedLetter;
      shouldCapitalize = false;
      continue;
    }

    shouldCapitalize = false;
    output += REVERSE_BRAILLE_PUNCTUATION[character] ?? character;
  }

  return output;
}

function encodeStandardGalactic(text) {
  return Array.from(text)
    .map((character) => STANDARD_GALACTIC_ALPHABET[character.toUpperCase()] ?? character)
    .join('');
}

function decodeStandardGalactic(text) {
  let output = '';
  let index = 0;

  while (index < text.length) {
    const matchingToken = STANDARD_GALACTIC_TOKENS.find(({ glyph }) =>
      text.startsWith(glyph, index),
    );

    if (matchingToken) {
      output += matchingToken.letter;
      index += matchingToken.glyph.length;
      continue;
    }

    const character = Array.from(text.slice(index))[0];
    output += character;
    index += character.length;
  }

  return output;
}

export const transformations = [
  {
    id: 'rot13',
    label: 'ROT13',
    category: 'cipher',
    description:
      'ROT13 shifts each letter by 13 places. Because the alphabet has 26 letters, the same operation ciphers and deciphers the text.',
    cipher: rot13,
    decipher: rot13,
  },
  {
    id: 'caesar',
    label: 'Caesar cipher',
    category: 'cipher',
    description:
      'The Caesar cipher shifts letters by a signed amount. Non-letter characters stay unchanged.',
    cipher: (text, options) => caesar(text, options.caesarShift),
    decipher: (text, options) => caesar(text, -normalizeShift(options.caesarShift)),
  },
  {
    id: 'substitution',
    label: 'Substitution cipher',
    category: 'cipher',
    description:
      'A substitution cipher maps A-Z to a custom 26-letter cipher alphabet. Deciphering reverses that alphabet mapping.',
    cipher: (text, options) => substitute(text, options.substitutionAlphabet),
    decipher: (text, options) => substitute(text, options.substitutionAlphabet, true),
  },
  {
    id: 'affine',
    label: 'Affine cipher',
    category: 'cipher',
    description:
      'The Affine cipher transforms letters with E(x) = (a*x + b) mod 26. The multiplier key must be coprime with 26.',
    cipher: (text, options) => affine(text, options),
    decipher: (text, options) => affine(text, options, true),
  },
  {
    id: 'atbash',
    label: 'Atbash cipher',
    category: 'cipher',
    description:
      'Atbash reverses the alphabet, mapping A to Z, B to Y, and so on. The same mapping deciphers the text.',
    cipher: atbash,
    decipher: atbash,
  },
  {
    id: 'rail-fence',
    label: 'Rail Fence cipher',
    category: 'cipher',
    description:
      'Rail Fence writes text in a zigzag across a chosen number of rails, then reads each rail in order.',
    cipher: (text, options) => encodeRailFence(text, options.railFenceKey),
    decipher: (text, options) => decodeRailFence(text, options.railFenceKey),
  },
  {
    id: 'binary',
    label: 'Binary',
    category: 'encoding',
    description:
      'Binary encoding converts each UTF-8 byte into an 8-bit base-2 value separated by spaces.',
    cipher: encodeBinary,
    decipher: decodeBinary,
  },
  {
    id: 'octal',
    label: 'Octal',
    category: 'encoding',
    description:
      'Octal encoding converts each UTF-8 byte into a base-8 value separated by spaces.',
    cipher: encodeOctal,
    decipher: decodeOctal,
  },
  {
    id: 'decimal-ascii',
    label: 'Decimal / ASCII',
    category: 'encoding',
    description:
      'Decimal / ASCII encoding converts each UTF-8 byte into its decimal character code.',
    cipher: encodeDecimal,
    decipher: decodeDecimal,
  },
  {
    id: 'hexadecimal',
    label: 'Hexadecimal',
    category: 'encoding',
    description:
      'Hexadecimal encoding converts each UTF-8 byte into a two-digit base-16 value.',
    cipher: encodeHex,
    decipher: decodeHex,
  },
  {
    id: 'base64',
    label: 'Base64',
    category: 'encoding',
    description:
      'Base64 represents UTF-8 bytes with a compact alphabet commonly used for web-safe text transport.',
    cipher: encodeBase64,
    decipher: decodeBase64,
  },
  {
    id: 'base32',
    label: 'Base32',
    category: 'encoding',
    description:
      'Base32 represents UTF-8 bytes with uppercase letters and digits 2-7, useful where case-insensitive text is helpful.',
    cipher: encodeBase32,
    decipher: decodeBase32,
  },
  {
    id: 'base58',
    label: 'Base58',
    category: 'encoding',
    description:
      'Base58 encodes bytes with an alphabet that avoids visually confusing characters like 0, O, I, and l.',
    cipher: encodeBase58,
    decipher: decodeBase58,
  },
  {
    id: 'morse',
    label: 'Morse Code',
    category: 'encoding',
    description:
      'Morse Code converts letters, numbers, and common punctuation into dots and dashes, using / between words.',
    cipher: encodeMorse,
    decipher: decodeMorse,
  },
  {
    id: 'braille',
    label: 'Braille',
    category: 'encoding',
    description:
      'Braille uses Unicode Grade 1-style cells for letters, numbers, and common punctuation. Decoding handles capital and number indicators.',
    cipher: encodeBraille,
    decipher: decodeBraille,
  },
  {
    id: 'standard-galactic',
    label: 'Standard Galactic Alphabet',
    category: 'encoding',
    description:
      'The Standard Galactic Alphabet is the decorative substitution alphabet seen in Commander Keen and Minecraft enchanting text. This tool uses a Unicode-friendly A-Z glyph approximation.',
    cipher: encodeStandardGalactic,
    decipher: decodeStandardGalactic,
  },
];

export function getTransformation(id) {
  return transformations.find((transformation) => transformation.id === id) ?? transformations[0];
}

export function getTransformationOptionError(id, options = {}) {
  if (id === 'substitution') {
    return getSubstitutionAlphabetError(options.substitutionAlphabet);
  }

  if (id === 'affine') {
    return getAffineError(options);
  }

  if (id === 'rail-fence') {
    return getRailFenceKeyError(options.railFenceKey ?? 3);
  }

  return '';
}

export function applyTransformation(id, mode, text, options = {}) {
  const transformation = getTransformation(id);
  const transform = mode === 'decipher' ? transformation.decipher ?? transformation.cipher : transformation.cipher;

  return transform(text, options);
}
