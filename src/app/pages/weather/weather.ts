import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { Refresh } from '../../components/refresh/refresh';
import { WeatherData, describe } from './weather-data';

const WINDS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

@Component({
  selector: 'app-weather',
  imports: [DatePipe, Refresh],
  templateUrl: './weather.html',
  styleUrl: './weather.sass',
})
export class Weather implements OnInit {
  protected readonly live = inject(WeatherData).karlsruhe;

  protected readonly view = computed(() => {
    const forecast = this.live.data();
    if (!forecast) {
      return null;
    }
    const { current, hourly, daily } = forecast;
    const coldest = Math.min(...daily.temperature_2m_min);
    const range = Math.max(...daily.temperature_2m_max) - coldest || 1;
    return {
      now: {
        ...describe(current.weather_code, current.is_day === 1),
        temperature: Math.round(current.temperature_2m),
        feelsLike: Math.round(current.apparent_temperature),
        humidity: current.relative_humidity_2m,
        rain: current.precipitation,
        wind: Math.round(current.wind_speed_10m),
        gusts: Math.round(current.wind_gusts_10m),
        from: WINDS[Math.round(current.wind_direction_10m / 45) % 8],
        sunrise: daily.sunrise[0].slice(11),
        sunset: daily.sunset[0].slice(11),
      },
      hours: hourly.time.map((time, i) => ({
        time: time.slice(11),
        ...describe(hourly.weather_code[i], hourly.is_day[i] === 1),
        temperature: Math.round(hourly.temperature_2m[i]),
        rain: hourly.precipitation[i],
        chance: hourly.precipitation_probability[i],
      })),
      days: daily.time.map((date, i) => ({
        date,
        ...describe(daily.weather_code[i]),
        low: Math.round(daily.temperature_2m_min[i]),
        high: Math.round(daily.temperature_2m_max[i]),
        // Position of the bar between the coldest and the warmest of the seven days.
        left: ((daily.temperature_2m_min[i] - coldest) / range) * 100,
        width: ((daily.temperature_2m_max[i] - daily.temperature_2m_min[i]) / range) * 100,
        rain: daily.precipitation_sum[i],
        chance: daily.precipitation_probability_max[i],
      })),
    };
  });

  ngOnInit() {
    this.live.refresh();
  }
}
