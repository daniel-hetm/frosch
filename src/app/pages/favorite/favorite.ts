import { Component, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { FrogCard } from '../../components/frog-card/frog-card';
import { FavoriteStore } from '../../services/favorite-store';
import { FrogProvider } from '../../services/frog-provider';

const notBlank = Validators.pattern(/\S/);

@Component({
  selector: 'app-favorite',
  imports: [FrogCard, MatButton, MatFormFieldModule, MatInput, ReactiveFormsModule],
  templateUrl: './favorite.html',
  styleUrl: './favorite.sass',
})
export class FavoritePage {
  private readonly store = inject(FavoriteStore);
  protected readonly frogs = inject(FrogProvider).frogs;
  protected readonly loveLevels = [1, 2, 3, 4, 5];

  protected readonly favorite = this.store.favorite;
  protected readonly favoriteFrog = computed(() =>
    this.frogs.find((frog) => frog.name === this.favorite()?.frogName),
  );
  protected readonly editing = signal(!this.favoriteFrog());

  protected readonly form = inject(NonNullableFormBuilder).group({
    frogName: ['', Validators.required],
    visitor: ['', [Validators.required, notBlank]],
    reason: ['', [Validators.required, notBlank]],
    love: [5, Validators.required],
  });

  protected edit() {
    const favorite = this.favorite();
    if (favorite) {
      this.form.setValue(favorite);
    }
    this.editing.set(true);
  }

  protected submit() {
    if (this.form.valid) {
      this.store.save(this.form.getRawValue());
      this.editing.set(false);
    }
  }
}
