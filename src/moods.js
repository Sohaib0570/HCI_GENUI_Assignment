export const products = [
  { id: 'meridian', name: 'The Meridian', category: 'THE EVERYDAY ORIGINAL', price: 18500, dial: '#263d46', strap: '#454b45', accent: '#c8c4ad', description: 'A deep forest dial, brushed steel case, and an easy-wearing woven strap. An understated companion for whatever the day holds.', specs: ['40 mm brushed steel case', 'Japanese quartz movement', 'Woven olive strap', '5 ATM water resistance'] },
  { id: 'sol', name: 'The Sol', category: 'A LITTLE SUNSHINE', price: 22000, dial: '#c66b3c', strap: '#bd7948', accent: '#e6c69c', description: 'Warm amber tones meet a sunray dial. A small celebration of the days you want to remember.', specs: ['38 mm gold-tone case', 'Japanese quartz movement', 'Tan vegan leather strap', '3 ATM water resistance'] },
  { id: 'still', name: 'The Still', category: 'LESS, BEAUTIFULLY', price: 16500, dial: '#e4ded1', strap: '#7a8c93', accent: '#919e9f', description: 'A soft ivory dial with room to breathe. Quiet details and a comfortable strap keep things simple.', specs: ['36 mm polished steel case', 'Japanese quartz movement', 'Soft blue woven strap', '3 ATM water resistance'] }
];

export const moods = {
  neutral: { label: 'Neutral', number: '01', eyebrow: 'EVERYDAY, EXCEPTIONAL', title: 'Time, on<br>your <em>terms.</em>', description: 'For the big plans. The small rituals. And all the beautifully ordinary moments in between.', cta: 'Find your everyday', collection: 'Considered design.<br>Everyday companions.', sub: 'Three originals. Each with a point of view.', tag: 'A BALANCED PERSPECTIVE', note: 'A little clarity for your everyday.', order: ['meridian', 'sol', 'still'], featured: 'meridian', layout: 'Balanced layout · Natural tones · All three watches' },
  happy: { label: 'Happy', number: '02', eyebrow: 'HERE’S TO THE GOOD TIMES', title: 'Make time<br>for <em>joy.</em>', description: 'Big smiles. Little victories. A watch that brings a little more sunshine to your everyday.', cta: 'Meet your bright side', collection: 'Good days.<br>Great company.', sub: 'A colourful cast for your next adventure.', tag: 'A BRIGHTER PERSPECTIVE', note: 'Let the good moments shine.', order: ['sol', 'meridian', 'still'], featured: 'sol', layout: 'Playful layout · Sunny colours · Colourful favourites first' },
  sad: { label: 'Sad', number: '03', eyebrow: 'THERE’S NO NEED TO RUSH', title: 'A moment.<br>Just for <em>you.</em>', description: 'Some days ask for a slower pace. Take your time, settle in, and explore something simple.', cta: 'Explore at your pace', collection: 'A quieter kind<br>of companion.', sub: 'One simple place to start. More when you’re ready.', tag: 'A GENTLER PERSPECTIVE', note: 'Your pace is the right pace.', order: ['still'], featured: 'still', layout: 'Quiet layout · Soft blue tones · One choice at a time' }
};

// Model labels describe facial appearance, not a person's true emotional state.
// Unsupported/uncertain expressions must never be forced into one of our themes.
export function expressionSuggestion(expressions, threshold = 0.65) {
  if (!expressions) return null;
  const entries = Object.entries(expressions).filter(([, score]) => Number.isFinite(score));
  entries.sort((a, b) => b[1] - a[1]);
  const top = entries[0];
  return top && top[1] >= threshold && Object.hasOwn(moods, top[0]) ? { mood: top[0], score: top[1] } : null;
}
export const money = value => `PKR ${value.toLocaleString('en-PK')}`;
