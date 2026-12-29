import { Cell, SandGrid } from './sand-grid';

describe('SandGrid', () => {
  const count = (grid: SandGrid, cell: Cell) => {
    let n = 0;
    for (let r = 0; r < grid.rows; r++) {
      for (let c = 0; c < grid.cols; c++) {
        n += grid.get(r, c) === cell ? 1 : 0;
      }
    }
    return n;
  };

  it('lets a grain fall one cell per step until it reaches the ground', () => {
    const grid = new SandGrid(3, 3);
    grid.set(0, 1, Cell.Sand);
    expect(grid.step()).toBeTrue();
    expect(grid.get(1, 1)).toBe(Cell.Sand);
    expect(grid.step()).toBeTrue();
    expect(grid.get(2, 1)).toBe(Cell.Sand);
    expect(grid.step()).toBeFalse();
  });

  it('lets a grain slide off a stone, but not through it', () => {
    const grid = new SandGrid(2, 3);
    grid.set(1, 1, Cell.Stone);
    grid.set(0, 1, Cell.Sand);
    grid.step();
    expect(grid.get(1, 1)).toBe(Cell.Stone);
    expect([grid.get(1, 0), grid.get(1, 2)].sort()).toEqual([Cell.Empty, Cell.Sand]);
  });

  it('settles without losing sand or changing the frog', () => {
    const grid = new SandGrid(40, 40);
    grid.placeFrog();
    const stones = count(grid, Cell.Stone);
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 40; c++) {
        grid.set(r, c, Cell.Sand);
      }
    }
    let steps = 0;
    while (grid.step() && steps < 1000) {
      steps++;
    }
    expect(steps).toBeLessThan(1000);
    expect(count(grid, Cell.Sand)).toBe(400);
    expect(count(grid, Cell.Stone)).toBe(stones);
  });

  it('ignores cells outside of the grid', () => {
    const grid = new SandGrid(2, 2);
    grid.set(0, 2, Cell.Stone);
    grid.set(-1, 0, Cell.Stone);
    expect(count(grid, Cell.Stone)).toBe(0);
  });
});
