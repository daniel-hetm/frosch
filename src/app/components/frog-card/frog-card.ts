import { Component, computed, inject, input } from '@angular/core';
import { Frog } from '../../models/frog';
import { FavoriteStore } from '../../services/favorite-store';

@Component({
  selector: 'app-frog-card',
  templateUrl: './frog-card.html',
  styleUrl: './frog-card.sass',
})
export class FrogCard {
  private readonly store = inject(FavoriteStore);

  readonly frog = input.required<Frog>();
  protected readonly isFavorite = computed(
    () => this.store.favorite()?.frogName === this.frog().name,
  );
}
