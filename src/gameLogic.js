export const CHAR_VALUES = {
  vowels: "aeiou",
  vowelScore: 1,
  consonantScore: 2,
};

export const normalizeWord = (str) => {
  return str.toLowerCase().trim();
};

export const CONDITIONS = [
  {
    id: "weight_lt_10",
    label: "Weight less than 10",
    validate: (word) => calculateWeight(word) < 10,
  },
  {
    id: "more_cons",
    label: "More consonants than vowels",
    validate: (word) => {
      const { v, c } = countChars(word);
      return c > v;
    },
  },
  {
    id: "exact_3_vowels",
    label: "Exactly 3 vowels",
    validate: (word) => countChars(word).v === 3,
  },
  {
    id: "even_sum",
    label: "The word weight is an even number",
    validate: (word) => calculateWeight(word) % 2 === 0,
  },
  {
    id: "min_6_letters",
    label: "At least 6 letters long",
    validate: (word) => word.length >= 6,
  },
  {
    id: "no_repeat",
    label: "No repeated letters",
    validate: (word) => new Set(word.toLowerCase().split("")).size === word.length,
  },
];

export const calculateWeight = (word, modifiers = {}) => {
  let total = 0;
  const normalized = word.toLowerCase();
  for (const char of normalized) {
    if (CHAR_VALUES.vowels.includes(char)) {
      total += CHAR_VALUES.vowelScore;
    } else if (/[a-z]/.test(char)) {
      total += CHAR_VALUES.consonantScore;
    }
  }
  return total;
};

export const countChars = (word) => {
  let v = 0;
  let c = 0;
  const normalized = word.toLowerCase();
  for (const char of normalized) {
    if (CHAR_VALUES.vowels.includes(char)) v++;
    else if (/[a-z]/.test(char)) c++;
  }
  return { v, c };
};

export const getRandomCondition = () => {
  return CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)];
};
