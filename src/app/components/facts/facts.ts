import { Component } from '@angular/core';

@Component({
  selector: 'app-facts',
  templateUrl: './facts.html',
  styleUrl: './facts.sass',
})
export class Facts {
  protected readonly facts = [
    { title: 'Frogs like Water', link: 'https://en.wikipedia.org/wiki/Frog' },
    { title: 'Frogs have 4 legs', link: 'https://en.wikipedia.org/wiki/Tetrapod' },
    {
      title: 'Some frogs are green',
      link: 'https://en.wikipedia.org/wiki/American_green_tree_frog',
    },
  ];
}
