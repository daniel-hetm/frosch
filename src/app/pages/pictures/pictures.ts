import { Component, inject } from '@angular/core';
import { FrogCard } from '../../components/frog-card/frog-card';
import { Magnifier } from '../../directives/magnifier';
import { FrogProvider } from '../../services/frog-provider';

@Component({
  selector: 'app-pictures',
  imports: [FrogCard, Magnifier],
  templateUrl: './pictures.html',
  styleUrl: './pictures.sass',
})
export class Pictures {
  protected readonly frogs = inject(FrogProvider).frogs;
}
