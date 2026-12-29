import { Injectable } from '@angular/core';
import { LiveData, getJson } from '../../utils/live-data';

/** The parts of the answer of the KVV timetable (EFA) that we use. */
type StopEvent = {
  departureTimePlanned: string;
  departureTimeEstimated?: string;
  isCancelled?: boolean;
  location: { disassembledName?: string };
  transportation: { number: string; destination: { name: string } };
  infos?: { infoLinks?: { subtitle?: string }[] }[];
};
export type Answer = { stopEvents?: StopEvent[] };

export type Departure = {
  line: string;
  destination: string;
  /** Expected time in ms, or the planned one if there is no live data. */
  time: number;
  live: boolean;
  /** Minutes behind the timetable. */
  delay: number;
  cancelled: boolean;
};
export type Platform = { name: string; next: string; departures: Departure[] };
export type Stop = { name: string; platforms: Platform[]; notices: string[] };

/** The stops, with the next stop from each platform to tell the directions apart. */
const STOPS: { id: string; name: string; next: Record<string, string> }[] = [
  {
    id: 'de:08212:402',
    name: 'Hauptfriedhof',
    next: {
      'Gleis 1': 'Karl-Wilhelm-Platz',
      'Gleis 2': 'Hirtenweg / Dunantstraße',
      'Gleis 3': 'Essenweinstraße / Dunantstraße',
      'Gleis 4': 'Hirtenweg / Karl-Wilhelm-Platz',
      'Bstg. A': 'Durlacher Tor',
      'Bstg. B': 'Hagsfeld',
    },
  },
  {
    id: 'de:08212:401',
    name: 'Karl-Wilhelm-Platz',
    next: { 'Gleis 1': 'Durlacher Tor', 'Gleis 2': 'Hauptfriedhof' },
  },
  {
    id: 'de:08212:6',
    name: 'Gottesauer Platz/BGV',
    next: { 'Gleis 1': 'Durlacher Tor', 'Gleis 2': 'Tullastraße' },
  },
];

@Injectable({ providedIn: 'root' })
export class DeparturesData {
  readonly stops = new LiveData(() => Promise.all(STOPS.map(loadStop)));
}

async function loadStop({ id, name, next }: (typeof STOPS)[number]): Promise<Stop> {
  const answer = await getJson<Answer>('https://projekte.kvv-efa.de/sl3-alone/XML_DM_REQUEST', {
    outputFormat: 'rapidJSON',
    type_dm: 'stop',
    name_dm: id,
    mode: 'direct',
    depType: 'stopEvents',
    useRealtime: '1',
    limit: '50',
  });
  return { name, ...readAnswer(answer, next) };
}

export function readAnswer(answer: Answer, next: Record<string, string>) {
  const platforms = new Map<string, Platform>();
  const notices = new Set<string>();
  for (const event of answer.stopEvents ?? []) {
    const name = event.location.disassembledName ?? 'Ohne Gleisangabe';
    if (!platforms.has(name)) {
      platforms.set(name, { name, next: next[name] ?? '', departures: [] });
    }
    const planned = Date.parse(event.departureTimePlanned);
    const time = Date.parse(event.departureTimeEstimated ?? event.departureTimePlanned);
    platforms.get(name)!.departures.push({
      line: event.transportation.number,
      destination: event.transportation.destination.name,
      time,
      live: event.departureTimeEstimated !== undefined,
      delay: Math.floor((time - planned) / 60_000),
      cancelled: event.isCancelled ?? false,
    });
    for (const link of (event.infos ?? []).flatMap((info) => info.infoLinks ?? [])) {
      if (link.subtitle) {
        notices.add(link.subtitle);
      }
    }
  }
  for (const platform of platforms.values()) {
    platform.departures.sort((a, b) => a.time - b.time);
  }
  return {
    // Trams ("Gleis") before buses ("Bstg.").
    platforms: [...platforms.values()].sort(
      (a, b) =>
        Number(b.name.startsWith('Gleis')) - Number(a.name.startsWith('Gleis')) ||
        a.name.localeCompare(b.name),
    ),
    notices: [...notices],
  };
}

const clock = new Intl.DateTimeFormat('de', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Berlin',
});

/** Text in the last column: minutes with live data, otherwise the time of the timetable. */
export function timeText(departure: Departure, now: number): string {
  if (departure.cancelled) {
    return 'fällt aus';
  }
  const minutes = Math.floor((departure.time - now) / 60_000);
  if (!departure.live || minutes >= 60) {
    return clock.format(departure.time);
  }
  return minutes < 1 ? 'sofort' : `${minutes} min`;
}
