import { runTests, type TestCase } from "dsa-runner";

// LeetCode 43

// Time: O(n1 * n2) | Space: O(n1 + n2)
function multiply(num1: string, num2: string): string {
  const n1 = num1.length;
  const n2 = num2.length;

  const product = Array(n1 + n2);

  for (let i2 = n2 - 1; i2 >= 0; i2--) {
    for (let i1 = n1 - 1; i1 >= 0; i1--) {
      const idx = i1 + i2 + 1;
      const num = Number(num2[i2]) * Number(num1[i1]);
      storeInProduct(num, idx);
    }
  }

  let res = "";
  for (const digit of product) {
    if (digit || res.length) {
      res += digit;
    }
  }

  return res.length ? res : "0";

  function storeInProduct(num: number, idx: number) {
    const sum = (product[idx] ?? 0) + num;

    product[idx] = sum % 10;

    const carry = Math.floor(sum / 10);

    if (carry > 0 && idx > 0) {
      storeInProduct(carry, idx - 1);
    }
  }
}

const len = 10;
const arg1 = "1".repeat(len);
const arg2 = "2".repeat(len);

const cases: TestCase<typeof multiply>[] = [
  { input: ["2", "3"], output: "6" },
  { input: ["123", "456"], output: "56088" },
  { input: ["3", "4"], output: "12" },
  { input: ["111", "222"], output: "24642" },

  { input: ["111", "0"], output: "0" },
  {
    input: [arg1, arg2],
    output: (BigInt(arg1) * BigInt(arg2)).toString(),
    hideLogs: true,
  },
];

runTests(multiply, cases);
