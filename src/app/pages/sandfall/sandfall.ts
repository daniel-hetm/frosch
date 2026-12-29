import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { Cell, SandGrid } from './sand-grid';

const GRID_SIZE = 80;
const CELL_SIZE = 6;
const STEP_MS = 1000 / 60;
const STONE_COLOR = '#4f9d5d';
const SAND_COLORS = ['#e8c987', '#dfbb70', '#d6ad5e'];

@Component({
  selector: 'app-sandfall',
  imports: [MatButton, MatButtonToggleModule],
  templateUrl: './sandfall.html',
  styleUrl: './sandfall.sass',
})
export class Sandfall implements AfterViewInit, OnDestroy {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('gridCanvas');
  private readonly zone = inject(NgZone);
  private readonly grid = new SandGrid(GRID_SIZE, GRID_SIZE);

  protected readonly canvasSize = GRID_SIZE * CELL_SIZE;
  protected readonly brushes = [
    { label: 'Sand', cell: Cell.Sand },
    { label: 'Stone', cell: Cell.Stone },
    { label: 'Eraser', cell: Cell.Empty },
  ];
  protected readonly brush = signal(Cell.Sand);

  private ctx!: CanvasRenderingContext2D;
  /** Where the pointer is held down, or null. */
  private pointer: { row: number; col: number } | null = null;
  private frameId: number | null = null;
  private lastStep = 0;

  ngAfterViewInit() {
    this.ctx = this.canvas().nativeElement.getContext('2d')!;
    this.reset();
  }

  ngOnDestroy() {
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
    }
  }

  protected reset() {
    this.grid.clear();
    this.grid.placeFrog();
    this.draw();
  }

  protected clear() {
    this.grid.clear();
    this.draw();
  }

  protected startDrawing(event: PointerEvent) {
    if (event.button !== 0) {
      return;
    }
    // Keeps the events coming when the pointer leaves the canvas.
    this.canvas().nativeElement.setPointerCapture(event.pointerId);
    this.pointer = this.cellAt(event);
    this.paint(this.pointer.row, this.pointer.col);
    this.run();
  }

  protected continueDrawing(event: PointerEvent) {
    if (!this.pointer) {
      return;
    }
    // Fast movements skip cells, so fill the line in between.
    const from = this.pointer;
    const to = this.cellAt(event);
    const distance = Math.max(Math.abs(to.row - from.row), Math.abs(to.col - from.col));
    for (let i = 1; i <= distance; i++) {
      this.paint(
        Math.round(from.row + ((to.row - from.row) * i) / distance),
        Math.round(from.col + ((to.col - from.col) * i) / distance),
      );
    }
    this.pointer = to;
  }

  protected stopDrawing() {
    this.pointer = null;
  }

  private cellAt(event: PointerEvent) {
    const rect = this.canvas().nativeElement.getBoundingClientRect();
    return {
      row: Math.floor(((event.clientY - rect.top) / rect.height) * GRID_SIZE),
      col: Math.floor(((event.clientX - rect.left) / rect.width) * GRID_SIZE),
    };
  }

  private paint(row: number, col: number) {
    const brush = this.brush();
    for (let r = row - 1; r <= row + 1; r++) {
      for (let c = col - 1; c <= col + 1; c++) {
        // Loose grains look more like sand than a solid block.
        if (brush !== Cell.Sand) {
          this.grid.set(r, c, brush);
        } else if (Math.random() < 0.3 && this.grid.get(r, c) === Cell.Empty) {
          this.grid.set(r, c, brush);
        }
      }
    }
  }

  /** Animates until the pointer is released and all sand has settled. */
  private run() {
    if (this.frameId !== null) {
      return;
    }
    const frame = (time: number) => {
      let active = true;
      // Fast displays draw more frames, but the sand should not fall faster.
      if (time - this.lastStep >= STEP_MS - 1) {
        this.lastStep = time;
        if (this.pointer) {
          this.paint(this.pointer.row, this.pointer.col);
        }
        active = this.grid.step() || this.pointer !== null;
        this.draw();
      }
      this.frameId = active ? requestAnimationFrame(frame) : null;
    };
    this.zone.runOutsideAngular(() => (this.frameId = requestAnimationFrame(frame)));
  }

  private draw() {
    this.ctx.clearRect(0, 0, this.canvasSize, this.canvasSize);
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const cell = this.grid.get(row, col);
        if (cell !== Cell.Empty) {
          this.ctx.fillStyle =
            cell === Cell.Stone ? STONE_COLOR : SAND_COLORS[(row * 7 + col * 5) % 3];
          this.ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
      }
    }
  }
}
