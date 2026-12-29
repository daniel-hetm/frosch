import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { LiveData } from '../../utils/live-data';

/** Refresh button with the time of the data. Nothing is loaded without a click. */
@Component({
  selector: 'app-refresh',
  imports: [DatePipe, MatButton],
  templateUrl: './refresh.html',
  styleUrl: './refresh.sass',
})
export class Refresh {
  readonly live = input.required<LiveData<unknown>>();
}
