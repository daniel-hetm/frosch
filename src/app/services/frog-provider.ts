import { Injectable } from '@angular/core';
import { Frog } from '../models/frog';

@Injectable({ providedIn: 'root' })
export class FrogProvider {
  readonly frogs: readonly Frog[] = [
    {
      name: 'froggo',
      species: 'Australian green tree frog',
      size: 3,
      img: 'assets/images/froggo.webp',
      special: false,
      photo: {
        author: 'LiquidGhoul',
        license: 'public domain',
        page: 'https://commons.wikimedia.org/wiki/File:Australia_green_tree_frog_(Litoria_caerulea)_crop.jpg',
      },
    },
    {
      name: 'forg',
      species: 'European tree frog',
      size: 1,
      img: 'assets/images/forg.webp',
      special: false,
      photo: {
        author: 'Anna N Chapman',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Hyla_arborea_5_5_17.jpg',
      },
    },
    {
      name: 'froggorino',
      species: 'Amazonian horned frog',
      size: 2,
      img: 'assets/images/froggorino.webp',
      special: true,
      photo: {
        author: 'jose_balderrama',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Ceratophrys_cornuta_623877118.jpg',
      },
    },
    {
      name: 'le frog',
      species: 'Australian green tree frogs',
      size: 2,
      img: 'assets/images/le-frog.webp',
      special: true,
      photo: {
        author: 'Inpacod2',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Two_Australian_White%27s_tree_frogs.jpg',
      },
    },
    {
      name: 'moss boss',
      species: 'Mossy frog',
      size: 2,
      img: 'assets/images/moss-boss.webp',
      special: true,
      photo: {
        author: 'TimVickers',
        license: 'public domain',
        page: 'https://commons.wikimedia.org/wiki/File:Theloderma_corticale_(2).jpg',
      },
    },
    {
      name: 'banana frog',
      species: 'Black-webbed flying frog',
      size: 2,
      img: 'assets/images/banana-frog.webp',
      special: false,
      photo: {
        author: 'Scott Loarie',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Rhacophorus_kio_4501485.jpg',
      },
    },
    {
      name: 'mister strawberry',
      species: 'Strawberry poison dart frog',
      size: 1,
      img: 'assets/images/mister-strawberry.webp',
      special: false,
      photo: {
        author: 'Scott Loarie',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Oophaga_pumilio_263283848.jpg',
      },
    },
    {
      name: 'flower frog',
      species: 'Common frog',
      size: 3,
      img: 'assets/images/flower-frog.webp',
      special: false,
      photo: {
        author: '5snake5',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Rana_temporaria_-_Grasfrosch_with_flower.jpg',
      },
    },
    {
      name: 'glassy',
      species: 'Atrato glass frog',
      size: 1,
      img: 'assets/images/glassy.webp',
      special: true,
      photo: {
        author: 'Nico',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Hyalinobatrachium_aureoguttatum_356182770.jpg',
      },
    },
    {
      name: 'hop solo',
      species: 'Malabar gliding frog',
      size: 2,
      img: 'assets/images/hop-solo.webp',
      special: false,
      photo: {
        author: 'Davidvraju',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Malabar_gliding_frog_Wayanad.jpg',
      },
    },
    {
      name: 'rusty',
      species: 'Harlequin tree frog',
      size: 2,
      img: 'assets/images/rusty.webp',
      special: false,
      photo: {
        author: 'Marius Burger',
        license: 'CC0',
        page: 'https://commons.wikimedia.org/wiki/File:Rhacophorus_pardalis_179811454.jpg',
      },
    },
    {
      name: 'mini strawberry',
      species: 'Strawberry poison dart frog',
      size: 1,
      img: 'assets/images/mini-strawberry.webp',
      special: false,
      photo: {
        author: 'John J. Mosesso, NBII',
        license: 'public domain',
        page: 'https://commons.wikimedia.org/wiki/File:Strawberry_Poison_Dart_Frog_-_Basti_morph.jpg',
      },
    },
  ];

  readonly specialFrogs = this.frogs.filter((frog) => frog.special);
}
