const adjectives = [
  'Bold',
  'Curious',
  'Quiet',
  'Neon',
  'Swift',
  'Clever',
  'Sunny',
  'Mellow',
  'Cosmic',
  'Sharp',
];

const nouns = [
  'Falcon',
  'Pixel',
  'Lantern',
  'Wave',
  'Cactus',
  'Meteor',
  'Panda',
  'Otter',
  'Comet',
  'Echo',
];

export function generateNickname(): string {
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const number = Math.floor(Math.random() * 900 + 100);

  return `${adjective}${noun}${number}`;
}
