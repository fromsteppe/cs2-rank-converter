export type TierName = 'Grey' | 'Light Blue' | 'Blue' | 'Purple' | 'Pink' | 'Red' | 'Gold';

export interface PremierTier {
  name: TierName;
  min: number;
  color: string;
}

export interface FaceitLevel {
  level: number;
  min: number;
  color: string;
}

export interface Tip {
  title: string;
  body: string;
}

/** [x, y] pairs. x must be strictly increasing; y must be non-decreasing for the curve to be invertible. */
export type Curve = readonly (readonly [number, number])[];

export const PREMIER_RANGE = { min: 0, max: 40000 } as const;
export const ELO_RANGE = { min: 100, max: 3500 } as const;

export const PREMIER_TIERS: readonly PremierTier[] = [
  { name: 'Grey', min: 0, color: '#b7bcc4' },
  { name: 'Light Blue', min: 5000, color: '#8fcbff' },
  { name: 'Blue', min: 10000, color: '#5a86ff' },
  { name: 'Purple', min: 15000, color: '#b06cff' },
  { name: 'Pink', min: 20000, color: '#ff5fd8' },
  { name: 'Red', min: 25000, color: '#ff4b4b' },
  { name: 'Gold', min: 30000, color: '#ffc93c' },
];

export const FACEIT_LEVELS: readonly FaceitLevel[] = [
  { level: 1, min: 100, color: '#e6e6e6' },
  { level: 2, min: 501, color: '#1ce400' },
  { level: 3, min: 751, color: '#1ce400' },
  { level: 4, min: 901, color: '#ffce00' },
  { level: 5, min: 1051, color: '#ffce00' },
  { level: 6, min: 1201, color: '#ffce00' },
  { level: 7, min: 1351, color: '#ffce00' },
  { level: 8, min: 1531, color: '#ff6309' },
  { level: 9, min: 1751, color: '#ff6309' },
  { level: 10, min: 2001, color: '#fe1f00' },
];

/** Premier rating → FACEIT Elo. Values between points are linearly interpolated. */
export const PREMIER_TO_ELO: Curve = [
  [0, 100],
  [5000, 500],
  [10000, 800],
  [15000, 1100],
  [20000, 1500],
  [25000, 2000],
  [30000, 2500],
  [35000, 3100],
  [40000, 3500],
];

/** Premier rating → share of active Premier players rated below it, in percent. */
export const PREMIER_PERCENTILE: Curve = [
  [0, 0],
  [5000, 15],
  [10000, 45],
  [15000, 75],
  [20000, 92],
  [25000, 98.2],
  [30000, 99.6],
  [35000, 99.95],
  [40000, 99.99],
];

export const TIPS: Record<TierName, readonly Tip[]> = {
  Grey: [
    { title: 'Crosshair at head height', body: 'Keep it where heads will appear, not on the floor. Most fights at this level are lost before the first bullet.' },
    { title: 'Stop before you shoot', body: 'Tap the opposite strafe key to stop dead, then fire. Running shots with a rifle are pure luck.' },
    { title: 'Buy with your team', body: 'If three players save and two force, everyone loses. Follow the team call even when it feels wrong.' },
    { title: 'Learn two smokes per map', body: 'One for your favourite site on T side, one to stall a push on CT. That alone wins rounds here.' },
  ],
  'Light Blue': [
    { title: 'Play within trade distance', body: 'Stay close enough that if your teammate dies, you can kill the shooter within a second or two.' },
    { title: 'Don’t re-peek after a kill', body: 'They know where you are now. Reposition or fall back instead of swinging the same angle again.' },
    { title: 'Prefire common spots', body: 'Clear default positions with your crosshair already placed. Run a prefire map once a day for ten minutes.' },
    { title: 'Respect the economy', body: 'Learn the loss bonus. Two eco rounds in a row are often better than three broken half-buys.' },
  ],
  Blue: [
    { title: 'Flash for yourself', body: 'Learn pop flashes for the angles you peek most. A self-flash turns a coin flip into a free kill.' },
    { title: 'Clear one angle at a time', body: 'Slice corners in small steps so only one enemy position can see you at once.' },
    { title: 'Listen before you commit', body: 'Footsteps and utility sounds tell you where the round is going. Shift-walk when information matters more than speed.' },
    { title: 'Drop for your best player', body: 'If your AWPer or entry is broke and you have spare money, buy for them.' },
  ],
  Purple: [
    { title: 'Make mid-round calls', body: 'Rounds are decided after the first contact. Say where to rotate or regroup, out loud, early.' },
    { title: 'Know when to save', body: 'A 1v3 with no utility is rarely worth it. Keeping a rifle often matters more next round than a hero attempt.' },
    { title: 'Molotovs win post-plants', body: 'Keep a molotov or incendiary for the bomb. Denying the defuse wins more retakes than aim does.' },
    { title: 'Watch your own demos', body: 'Review deaths only. Most of them repeat the same mistake: an unnecessary peek or an untraded position.' },
  ],
  Pink: [
    { title: 'Anti-eco discipline', body: 'Don’t peek alone against pistols. Stay together, use utility and let them come to you.' },
    { title: 'Read opponent tendencies', body: 'By round six you know who pushes and who lurks. Adjust your setup around that, not a fixed default.' },
    { title: 'Execute utility together', body: 'Smokes, flashes and molotovs landing within two seconds of each other are worth more than any single lineup.' },
    { title: 'Calm under pressure', body: 'When clutches go wrong it’s usually rushed crosshair movement. Breathe, isolate the duel, then shoot.' },
  ],
  Red: [
    { title: 'Counter their defaults', body: 'If they stack a site every eco round, hit it with utility on full buys or go the other way.' },
    { title: 'Track the enemy', body: 'Count kills, utility used and last-seen positions. Knowing where the remaining players are wins late rounds.' },
    { title: 'Trade efficiently', body: 'Entry fragging only pays off if the second player is ready to trade. Agree on who goes first and who follows.' },
    { title: 'Warm up before ranked', body: 'Twenty minutes of deathmatch or aim drills first. The first game of the day is often the worst one.' },
  ],
  Gold: [
    { title: 'Own one role', body: 'Entry, support, AWP, lurk or IGL. Small mistakes at this level come from playing roles you don’t specialise in.' },
    { title: 'Review positioning in 2D', body: 'Use the 2D replay to see where you were exposed to more than one angle. Fix one position per session.' },
    { title: 'Short comms', body: 'Location, count, health. Anything longer interrupts the next call.' },
    { title: 'Manage long sessions', body: 'Set a stop rule, for example two losses in a row. Elo drops at this level come from tilt, not aim.' },
  ],
};
