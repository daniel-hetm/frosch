import { Component, computed, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { FrogProvider } from '../../services/frog-provider';
import { FrogCard } from '../frog-card/frog-card';

@Component({
  selector: 'app-special',
  imports: [FrogCard, MatButton],
  templateUrl: './special.html',
  styleUrl: './special.sass',
})
export class Special {
  private readonly frogs = inject(FrogProvider).specialFrogs;
  private readonly index = signal(0);

  protected readonly clicked = signal(false);
  protected readonly frog = computed(() => this.frogs[this.index()]);

  protected next() {
    this.clicked.update((clicked) => !clicked);
    this.index.update((index) => (index + 1) % this.frogs.length);
  }
}
