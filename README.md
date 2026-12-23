# First to Pass: Longest Palindromic Substring

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Shanumameyra/makefun-longest-palindromic-substring/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Shanumameyra/makefun-longest-palindromic-substring/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

A Node 22 program (`main.ts`) for the make.fun bounty
[First to Pass: Longest Palindromic Substring](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

It reads the single case file in the input directory (`/input/<id>.in`,
or `$MAKEFUN_INPUT_DIR`), and for each line writes the length of the
longest palindromic substring in that line to `/output/<id>.out`
(or `$MAKEFUN_OUTPUT_DIR`), one integer per line, in order.

## Algorithm

Manacher's algorithm, O(n) time and O(n) space per line, computing the
odd- and even-centred palindrome radii in two linear passes.
Characters are compared exactly as written — case, spaces and
punctuation all count — and an empty line answers 0. A maximum-size
case (20,000 lines / 1 MB, lines up to 5,000 characters) runs in a
fraction of the per-case time cap.

## Verification

Checked locally against a brute-force substring search on edge cases
(empty, single character, all-same, mixed case, spaces, punctuation)
and 2,500 seeded random strings over several alphabets, including
planted palindromes, plus the kit's public examples
(`ex-brief` and `p1-practice`), which match exactly.

## License

MIT — see [LICENSE](LICENSE).
