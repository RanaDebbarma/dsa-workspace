import { runTests, type TestCase } from "dsa-runner";

// LeetCode 929

// Time: O(n) | Space: O(n)
function numUniqueEmails(emails: string[]): number {
  const emailSet = new Set<string>();

  for (const email of emails) {
    const [local, domainName] = email.split("@");

    let normalized = "";

    for (const ch of local) {
      if (ch === "+") break;
      if (ch === ".") continue;
      normalized += ch;
    }

    emailSet.add(normalized + "@" + domainName);
  }

  return emailSet.size;
}

const cases: TestCase<typeof numUniqueEmails>[] = [
  {
    input: [
      [
        "test.email+alex@leetcode.com",
        "test.e.mail+bob.cathy@leetcode.com",
        "testemail+david@lee.tcode.com",
      ],
    ],
    output: 2,
  },
  {
    input: [["a@leetcode.com", "b@leetcode.com", "c@leetcode.com"]],
    output: 3,
  },
];

runTests(numUniqueEmails, cases, {});
