import { runTests, type TestCase } from "dsa-runner";

// LeetCode 71

// Time: O(n), Space: O(n)
function simplifyPath(path: string): string {
  const len = path.length;
  const simplifiedPath: string[] = [];

  let i = 0;
  while (i < len) {
    while (i < len && path[i] === "/") i++;

    const start = i;
    while (i < len && path[i] !== "/") i++;

    const fileName = path.slice(start, i);

    if (fileName === "..") simplifiedPath.length && simplifiedPath.pop();
    else if (fileName && fileName !== ".") simplifiedPath.push(fileName);
  }

  return `/${simplifiedPath.join("/")}`;
}

const cases: TestCase<typeof simplifyPath>[] = [
  { input: ["/home/"], output: "/home" },
  { input: ["/home//foo/"], output: "/home/foo" },
  {
    input: ["/home/user/Documents/../Pictures"],
    output: "/home/user/Pictures",
  },
  { input: ["/../"], output: "/" },
  { input: ["/.../a/../b/c/../d/./"], output: "/.../b/d" },
  { input: ["/a/b/../../.."], output: "/" },
];

runTests(simplifyPath, cases, { showHint: false });
