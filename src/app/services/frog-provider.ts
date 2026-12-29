import { Injectable } from '@angular/core';
import { Frog } from '../models/frog';

@Injectable({ providedIn: 'root' })
export class FrogProvider {
  readonly frogs: readonly Frog[] = [
    { name: 'froggo', size: 3, img: 'assets/images/frog1.jpg', special: false },
    { name: 'forg', size: 1, img: 'assets/images/frog2.jpg', special: false },
    { name: 'froggorino', size: 2, img: 'assets/images/frog3.jpg', special: true },
    { name: 'le frog', size: 1, img: 'assets/images/frog4.jpg', special: true },
  ];

  readonly specialFrogs = this.frogs.filter((frog) => frog.special);
}
