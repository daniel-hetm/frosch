import { TestBed } from '@angular/core/testing';
import { FavoriteStore } from '../../services/favorite-store';
import { FrogCard } from './frog-card';

describe('FrogCard', () => {
  beforeEach(() => localStorage.removeItem('frosch.favorite'));
  afterEach(() => localStorage.removeItem('frosch.favorite'));

  it('shows the frog and marks it once it is the favorite', () => {
    const fixture = TestBed.createComponent(FrogCard);
    fixture.componentRef.setInput('frog', {
      name: 'kermit',
      species: 'Puppet',
      size: 2,
      img: '',
      special: false,
      photo: { author: '', license: '', page: '' },
    });
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('h3')?.textContent).toBe('kermit');
    expect(element.querySelector('.special')).toBeNull();
    expect(element.querySelector('.favorite')).toBeNull();

    TestBed.inject(FavoriteStore).save({ frogName: 'kermit', visitor: 'A', reason: 'B', love: 3 });
    fixture.detectChanges();
    expect(element.querySelector('.favorite')).not.toBeNull();
  });
});
