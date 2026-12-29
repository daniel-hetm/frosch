import { Answer, readAnswer, timeText } from './departures-data';

const event = (
  platform: string | undefined,
  line: string,
  planned: string,
  estimated?: string,
) => ({
  departureTimePlanned: planned,
  departureTimeEstimated: estimated,
  location: { disassembledName: platform },
  transportation: { number: line, destination: { name: 'Rintheim' } },
  infos: [{ infoLinks: [{ subtitle: 'Umleitung' }] }],
});

describe('departures', () => {
  it('makes one board per platform, trams first, sorted by the expected time', () => {
    const answer: Answer = {
      stopEvents: [
        event('Bstg. A', '125X', '2026-12-29T17:20:00Z'),
        event('Gleis 2', '4', '2026-12-29T17:21:00Z', '2026-12-29T17:29:30Z'),
        event('Gleis 2', '3', '2026-12-29T17:25:00Z', '2026-12-29T17:25:00Z'),
      ],
    };
    const { platforms, notices } = readAnswer(answer, { 'Gleis 2': 'Hauptfriedhof' });
    expect(platforms.map((p) => [p.name, p.next])).toEqual([
      ['Gleis 2', 'Hauptfriedhof'],
      ['Bstg. A', ''],
    ]);
    expect(platforms[0].departures.map((d) => [d.line, d.delay])).toEqual([
      ['3', 0],
      ['4', 8],
    ]);
    expect(notices).toEqual(['Umleitung']);
    expect(readAnswer({}, {}).platforms).toEqual([]);
  });

  it('shows minutes only for live data', () => {
    const now = Date.parse('2026-12-29T17:20:00Z');
    const base = { line: '3', destination: '', delay: 0, live: true, cancelled: false };
    const at = (minutes: number) => ({ ...base, time: now + minutes * 60_000 });
    expect(timeText(at(0.9), now)).toBe('sofort');
    expect(timeText(at(7.9), now)).toBe('7 min');
    expect(timeText({ ...at(10), live: false }, now)).toBe('18:30');
    expect(timeText(at(70), now)).toBe('19:30');
    expect(timeText({ ...at(5), cancelled: true }, now)).toBe('fällt aus');
  });
});
