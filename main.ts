// Longest palindromic substring length, one answer per input line.
// Manacher's algorithm: O(n) time and O(n) space per line, so a
// 5,000-character line (the stated maximum) is handled in well
// under a millisecond and even 20,000 such lines stay far inside
// the per-case time cap. Characters are compared exactly as
// written: case, spaces and punctuation all count.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Length of the longest palindromic substring of s.
// d1[i] = radius count of odd palindromes centred at i
//         (palindrome spans i-d1[i]+1 .. i+d1[i]-1, length 2*d1[i]-1)
// d2[i] = radius count of even palindromes centred between i-1 and i
//         (palindrome spans i-d2[i] .. i+d2[i]-1, length 2*d2[i])
function longestPalindromeLength(s: string): number {
  const n = s.length;
  if (n < 2) return n;
  let best = 1;

  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
    if (best === n) return n;
  }

  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
    const len = 2 * d2[i];
    if (len > best) best = len;
    if (best === n) return n;
  }

  return best;
}

// The grader mounts one case at /input/<id>.in and reads the answer
// from /output/<id>.out. Outside a container, grade-local passes the
// directories as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR instead.
function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const inputName = readdirSync(inputDir).find((name) =>
    name.endsWith(".in"),
  );
  if (!inputName) return;
  const id = inputName.slice(0, -".in".length);

  const text = readFileSync(join(inputDir, inputName), "utf8");
  // Every line ends with LF, including the last; nothing after the
  // final LF is a line. An empty line is a line and answers 0.
  let lines: string[];
  if (text.length === 0) {
    lines = [];
  } else {
    lines = text.split("\n");
    if (lines[lines.length - 1] === "") lines.pop();
  }

  const answers = new Array<string>(lines.length);
  for (let i = 0; i < lines.length; i++) {
    // Tolerate a stray CR even though the brief pins LF endings.
    const line = lines[i].endsWith("\r") ? lines[i].slice(0, -1) : lines[i];
    answers[i] = String(longestPalindromeLength(line));
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    join(outputDir, `${id}.out`),
    answers.length ? answers.join("\n") + "\n" : "",
  );
}

main();

