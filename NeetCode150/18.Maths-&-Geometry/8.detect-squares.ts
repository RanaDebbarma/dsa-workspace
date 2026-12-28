import { runClassTests } from "dsa-runner";
import { serializeForDisplay } from "dsa-runner/render/display.js";

// LeetCode 2013

// ────────────────────────────────────────────────────────────────────────────
// Time: O(n) | Space: O(n)
class DetectSquares {
  // x -> (y -> frequency)
  // Groups points by their X-coordinate for efficient vertical-pair lookup.
  private pointsByX = new Map<number, Map<number, number>>();

  // Time: O(1) | Space: O(1)
  add(point: number[]): void {
    const [x, y] = point;

    if (!this.pointsByX.has(x)) {
      this.pointsByX.set(x, new Map());
    }

    const pointsAtX = this.pointsByX.get(x)!;
    pointsAtX.set(y, (pointsAtX.get(y) ?? 0) + 1);
  }

  // Time: O(k) | Space: O(1) auxiliary
  // k = number of distinct Y-coordinates
  count(point: number[]): number {
    const [qx, qy] = point;

    // Find all points vertically aligned with the query.
    const verticalPoints = this.pointsByX.get(qx);
    if (!verticalPoints) return 0;

    let squares = 0;

    for (const [y, verticalFreq] of verticalPoints) {
      // The vertical pair determines the square's side length.
      // Skip the query point itself (zero-length square).
      const sideLength = Math.abs(qy - y);
      if (sideLength === 0) continue;

      // The remaining two corners can lie on either side.
      const rightPoints = this.pointsByX.get(qx + sideLength);
      const leftPoints = this.pointsByX.get(qx - sideLength);

      // Count squares extending to the right.
      if (rightPoints) {
        const bottomFreq = rightPoints.get(qy) ?? 0;
        const topFreq = rightPoints.get(y) ?? 0;

        squares += verticalFreq * bottomFreq * topFreq;
      }

      // Count squares extending to the left.
      if (leftPoints) {
        const bottomFreq = leftPoints.get(qy) ?? 0;
        const topFreq = leftPoints.get(y) ?? 0;

        squares += verticalFreq * bottomFreq * topFreq;
      }
    }

    return squares;
  }
}

// ────────────────────────────────────────────────────────────────────────────
runClassTests(DetectSquares, [
  {
    operations: [
      "DetectSquares",
      "add",
      "add",
      "add",
      "count",
      "count",
      "add",
      "count",
      // edge
      "add",
      "add",
      "add",
      "count",
    ],
    args: [
      [],
      [[3, 10]],
      [[11, 2]],
      [[3, 2]],
      [[11, 10]],
      [[14, 8]],
      [[11, 2]],
      [[11, 10]],
      // edge
      [[3, 10]],
      [[3, 10]],
      [[3, 10]],
      [[11, 10]],
    ],
    expected: [
      null,
      null,
      null,
      null,
      1,
      0,
      null,
      2,
      // edege
      null,
      null,
      null,
      8,
    ],
    onStep: (() => {
      const points: [number, number][] = [];
      return ({ op, args, result, isConstructor }) => {
        if (isConstructor) {
          points.length = 0;
          return;
        }
        if (op === "add") {
          points.push(args[0] as [number, number]);
        } else if (op === "count" && points.length > 0) {
          console.log(serializeForDisplay(points, { visualizeAs: "plane" }));
        }
      };
    })(),
  },
]);
