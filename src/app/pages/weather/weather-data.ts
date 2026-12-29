import { Injectable } from '@angular/core';
import { LiveData, getJson } from '../../utils/live-data';

/** The parts of the answer of Open-Meteo that we use. Times are local, like 2026-12-29T18:00. */
export type Forecast = {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    precipitation: number;
    weather_code: number;
    is_day: number;
    wind_speed_10m: number;
    wind_gusts_10m: number;
    wind_direction_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation: number[];
    precipitation_probability: (number | null)[];
    weather_code: number[];
    is_day: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    precipitation_probability_max: (number | null)[];
    sunrise: string[];
    sunset: string[];
  };
};

@Injectable({ providedIn: 'root' })
export class WeatherData {
  readonly karlsruhe = new LiveData(() =>
    getJson<Forecast>('https://api.open-meteo.com/v1/forecast', {
      latitude: '49.0094',
      longitude: '8.4044',
      timezone: 'Europe/Berlin',
      current:
        'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,' +
        'is_day,wind_speed_10m,wind_gusts_10m,wind_direction_10m',
      hourly: 'temperature_2m,precipitation,precipitation_probability,weather_code,is_day',
      forecast_hours: '24',
      daily:
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,' +
        'precipitation_probability_max,sunrise,sunset',
      forecast_days: '7',
    }),
  );
}

/** Meaning of the WMO weather codes: https://open-meteo.com/en/docs */
export function describe(code: number, day = true): { icon: string; text: string } {
  if (code === 0) return { icon: day ? '☀️' : '🌙', text: 'Clear sky' };
  if (code === 1) return { icon: day ? '🌤️' : '🌙', text: 'Mostly clear' };
  if (code === 2) return { icon: day ? '⛅' : '☁️', text: 'Partly cloudy' };
  if (code === 3) return { icon: '☁️', text: 'Overcast' };
  if (code <= 48) return { icon: '🌫️', text: 'Fog' };
  if (code <= 57) return { icon: '🌦️', text: 'Drizzle' };
  if (code === 66 || code === 67) return { icon: '🌧️', text: 'Freezing rain' };
  if (code <= 65) return { icon: '🌧️', text: 'Rain' };
  if (code <= 77) return { icon: '🌨️', text: 'Snow' };
  if (code <= 82) return { icon: '🌦️', text: 'Rain showers' };
  if (code <= 86) return { icon: '🌨️', text: 'Snow showers' };
  return { icon: '⛈️', text: 'Thunderstorm' };
}
