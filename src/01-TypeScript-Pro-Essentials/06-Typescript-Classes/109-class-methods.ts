class CanvasNode {
  x: number = 0
  y: number = 0

  move1 = (x: number, y: number) => {
    this.x = x
    this.y = y
  }

  move2(x: number, y: number) {
    this.x = x
    this.y = y
  }
}

export { CanvasNode }

/**
 * compile to Javascript
 *
 * "use strict";
 * class CanvasNode {
 *     constructor() {
 *         this.x = 0;
 *         this.y = 0;
 *         this.move1 = (x, y) => {
 *             this.x = x;
 *             this.y = y;
 *         };
 *     }
 *     move2(x, y) {
 *         this.x = x;
 *         this.y = y;
 *     }
 * }
 */
