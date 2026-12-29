export enum Cell {
  Empty,
  Sand,
  Stone,
}

// Drawn in stone, so the sand piles up on it.
const PIXEL_FROG = [
  '...###........###...',
  '..#####......#####..',
  '..##.##......##.##..',
  '..################..',
  '.##################.',
  '.##################.',
  '.###............###.',
  '..################..',
  '...##############...',
  '.##################.',
  '####.##########.####',
  '###..##########..###',
  '###..##########..###',
  '#####.########.#####',
];

/** The falling sand simulation, independent of how it is drawn. */
export class SandGrid {
  private readonly cells: Uint8Array;

  constructor(
    readonly rows: number,
    readonly cols: number,
  ) {
    this.cells = new Uint8Array(rows * cols);
  }

  get(row: number, col: number): Cell {
    return this.cells[row * this.cols + col];
  }

  set(row: number, col: number, cell: Cell) {
    if (this.contains(row, col)) {
      this.cells[row * this.cols + col] = cell;
    }
  }

  clear() {
    this.cells.fill(Cell.Empty);
  }

  /** Puts the frog in the middle of the ground. */
  placeFrog() {
    const top = this.rows - PIXEL_FROG.length;
    const left = Math.floor((this.cols - PIXEL_FROG[0].length) / 2);
    PIXEL_FROG.forEach((line, row) =>
      [...line].forEach((char, col) => {
        if (char === '#') {
          this.set(top + row, left + col, Cell.Stone);
        }
      }),
    );
  }

  /** Moves every grain by at most one cell. Returns false once all sand has settled. */
  step(): boolean {
    let moved = false;
    // Bottom-up, so that a grain is not moved twice in one step.
    for (let row = this.rows - 2; row >= 0; row--) {
      for (let col = 0; col < this.cols; col++) {
        if (this.get(row, col) === Cell.Sand && this.fall(row, col)) {
          moved = true;
        }
      }
    }
    return moved;
  }

  private fall(row: number, col: number): boolean {
    const side = Math.random() < 0.5 ? -1 : 1;
    for (const target of [col, col + side, col - side]) {
      if (this.contains(row + 1, target) && this.get(row + 1, target) === Cell.Empty) {
        this.set(row, col, Cell.Empty);
        this.set(row + 1, target, Cell.Sand);
        return true;
      }
    }
    return false;
  }

  private contains(row: number, col: number): boolean {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }
}
