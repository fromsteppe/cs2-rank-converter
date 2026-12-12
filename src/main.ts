import './style.css';
import { ELO_RANGE, PREMIER_RANGE, PREMIER_TIERS, TIPS } from './data/rankMapping.ts';
import {
  clamp,
  eloToPremier,
  faceitLevel,
  formatTopShare,
  percentileBelow,
  premierTier,
  premierToElo,
} from './rank.ts';

type Mode = 'premier' | 'faceit';

const MODES = {
  premier: {
    range: PREMIER_RANGE,
    step: 50,
    initial: 12000,
    presets: [5000, 10000, 15000, 20000, 25000, 30000],
    inputLabel: 'Your Premier rating',
    outputLabel: 'Estimated FACEIT Elo',
  },
  faceit: {
    range: ELO_RANGE,
    step: 5,
    initial: 1200,
    presets: [751, 1051, 1351, 1531, 1751, 2001],
    inputLabel: 'Your FACEIT Elo',
    outputLabel: 'Estimated Premier rating',
  },
} as const;

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const numberInput = byId<HTMLInputElement>('value-input');
const rangeInput = byId<HTMLInputElement>('value-range');
const presets = byId<HTMLDivElement>('presets');
const modeButtons = document.querySelectorAll<HTMLButtonElement>('[data-mode]');

const groupDigits = new Intl.NumberFormat('en-US');
const formatPremier = (rating: number) => groupDigits.format(rating);

let mode: Mode = 'premier';
let current: number = MODES.premier.initial;

function premierBadge(rating: number): string {
  const tier = premierTier(rating);
  return `<span class="swatch" style="--swatch:${tier.color}"></span>${tier.name} tier`;
}

function faceitBadge(elo: number): string {
  const level = faceitLevel(elo);
  return `<span class="level" style="--swatch:${level.color}">${level.level}</span>FACEIT level ${level.level}`;
}

function buildDistribution() {
  const bar = byId<HTMLDivElement>('distribution-bar');
  bar.replaceChildren(
    ...PREMIER_TIERS.map((tier, i) => {
      const next = PREMIER_TIERS[i + 1];
      const share = (next ? percentileBelow(next.min) : 100) - percentileBelow(tier.min);
      const segment = document.createElement('span');
      segment.className = 'distribution-segment';
      segment.style.flexGrow = String(share);
      segment.style.setProperty('--swatch', tier.color);
      segment.title = `${tier.name}: ~${share.toFixed(1)}% of players`;
      return segment;
    }),
  );
}

function renderPresets() {
  const format = mode === 'premier' ? formatPremier : String;
  presets.replaceChildren(
    ...MODES[mode].presets.map((value) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = format(value);
      button.addEventListener('click', () => setValue(value, true));
      return button;
    }),
  );
}

function render() {
  const premier = mode === 'premier' ? current : eloToPremier(current);
  const elo = mode === 'faceit' ? current : premierToElo(current);
  const tier = premierTier(premier);
  const below = percentileBelow(premier);

  document.documentElement.style.setProperty('--accent', tier.color);

  byId('input-badge').innerHTML = mode === 'premier' ? premierBadge(premier) : faceitBadge(elo);
  byId('output-value').textContent = mode === 'premier' ? String(elo) : formatPremier(premier);
  byId('output-badge').innerHTML = mode === 'premier' ? faceitBadge(elo) : premierBadge(premier);

  byId('top-share').textContent = formatTopShare(below);
  byId('better-than').textContent = `Better than about ${below.toFixed(1)}% of active Premier players.`;
  byId('distribution-marker').style.left = `${below}%`;

  byId('tips-heading').textContent = `What to work on in ${tier.name}`;
  byId('tips-list').replaceChildren(
    ...TIPS[tier.name].map((tip) => {
      const item = document.createElement('li');
      const title = document.createElement('h3');
      const body = document.createElement('p');
      title.textContent = tip.title;
      body.textContent = tip.body;
      item.append(title, body);
      return item;
    }),
  );
}

function setValue(value: number, syncNumberInput: boolean) {
  const { min, max } = MODES[mode].range;
  current = Math.round(clamp(value, min, max));
  rangeInput.value = String(current);
  if (syncNumberInput) numberInput.value = String(current);
  render();
}

function setMode(next: Mode) {
  if (next === mode) return;
  const converted = next === 'faceit' ? premierToElo(current) : eloToPremier(current);
  mode = next;
  const config = MODES[mode];

  for (const button of modeButtons) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  byId('input-label').textContent = config.inputLabel;
  byId('output-label').textContent = config.outputLabel;
  for (const input of [numberInput, rangeInput]) {
    input.min = String(config.range.min);
    input.max = String(config.range.max);
    input.step = String(config.step);
  }
  renderPresets();
  setValue(converted, true);
}

numberInput.addEventListener('input', () => {
  if (numberInput.value !== '') setValue(numberInput.valueAsNumber, false);
});
numberInput.addEventListener('change', () => {
  setValue(numberInput.value === '' ? current : numberInput.valueAsNumber, true);
});
rangeInput.addEventListener('input', () => setValue(rangeInput.valueAsNumber, true));
for (const button of modeButtons) {
  button.addEventListener('click', () => setMode(button.dataset.mode as Mode));
}

for (const input of [numberInput, rangeInput]) {
  input.min = String(PREMIER_RANGE.min);
  input.max = String(PREMIER_RANGE.max);
  input.step = String(MODES.premier.step);
}
buildDistribution();
renderPresets();
setValue(current, true);
