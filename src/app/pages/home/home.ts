import { Component } from '@angular/core';
import { Facts } from '../../components/facts/facts';
import { Special } from '../../components/special/special';

@Component({
  selector: 'app-home',
  imports: [Facts, Special],
  templateUrl: './home.html',
  styleUrl: './home.sass',
})
export class Home {}
