export interface TraceWaypoint {
  n: number;
  x: number;
  y: number;
}

export interface TraceItemDef {
  label: string;
  word: string;
  guidePath: string;
  waypoints: TraceWaypoint[];
  tip: string;
}

export const ALPHABET_TRACE_ITEMS: TraceItemDef[] = [
  {
    label: 'A',
    word: 'Apple',
    guidePath: 'M 96 278 L 180 58 L 264 278 M 126 204 L 234 204',
    waypoints: [
      { n: 1, x: 96, y: 278 },
      { n: 2, x: 180, y: 58 },
      { n: 3, x: 264, y: 278 },
      { n: 4, x: 234, y: 204 },
    ],
    tip: 'Climb up from dot 1 to dot 2, slide down to dot 3, and cross to dot 4.',
  },
  {
    label: 'B',
    word: 'Butterfly',
    guidePath:
      'M 110 58 L 110 278 M 110 58 C 232 58 232 164 110 164 M 110 164 C 242 164 242 278 110 278',
    waypoints: [
      { n: 1, x: 110, y: 58 },
      { n: 2, x: 110, y: 278 },
      { n: 3, x: 204, y: 111 },
      { n: 4, x: 212, y: 221 },
    ],
    tip: 'Draw straight down from dot 1 to dot 2, then loop round dots 3 and 4.',
  },
  {
    label: 'C',
    word: 'Clover',
    guidePath: 'M 244 86 C 194 42 106 72 106 168 C 106 264 194 294 244 250',
    waypoints: [
      { n: 1, x: 244, y: 86 },
      { n: 2, x: 106, y: 168 },
      { n: 3, x: 244, y: 250 },
    ],
    tip: 'Curve like a gentle moon from dot 1 past dot 2 down to dot 3.',
  },
  {
    label: 'D',
    word: 'Duck',
    guidePath: 'M 110 58 L 110 278 M 110 58 C 254 58 254 278 110 278',
    waypoints: [
      { n: 1, x: 110, y: 58 },
      { n: 2, x: 110, y: 278 },
      { n: 3, x: 218, y: 168 },
    ],
    tip: 'Go down from dot 1 to dot 2, then draw a big round tummy through dot 3.',
  },
  {
    label: 'E',
    word: 'Elephant',
    guidePath: 'M 116 58 L 116 278 M 116 58 L 244 58 M 116 168 L 222 168 M 116 278 L 244 278',
    waypoints: [
      { n: 1, x: 116, y: 58 },
      { n: 2, x: 116, y: 278 },
      { n: 3, x: 244, y: 58 },
      { n: 4, x: 222, y: 168 },
      { n: 5, x: 244, y: 278 },
    ],
    tip: 'Draw down from 1 to 2, then draw three friendly arms to dots 3, 4, and 5.',
  },
  {
    label: 'F',
    word: 'Frog',
    guidePath: 'M 118 58 L 118 278 M 118 58 L 244 58 M 118 168 L 222 168',
    waypoints: [
      { n: 1, x: 118, y: 58 },
      { n: 2, x: 118, y: 278 },
      { n: 3, x: 244, y: 58 },
      { n: 4, x: 222, y: 168 },
    ],
    tip: 'Go straight down from 1 to 2, then trace across the top to 3 and middle to 4.',
  },
  {
    label: 'G',
    word: 'Garden',
    guidePath: 'M 242 88 C 192 44 104 72 104 168 C 104 264 192 290 246 250 L 246 174 L 188 174',
    waypoints: [
      { n: 1, x: 242, y: 88 },
      { n: 2, x: 104, y: 168 },
      { n: 3, x: 246, y: 250 },
      { n: 4, x: 188, y: 174 },
    ],
    tip: 'Curve from 1 through 2 and 3, then tuck in to dot 4.',
  },
  {
    label: 'H',
    word: 'Hat',
    guidePath: 'M 106 58 L 106 278 M 254 58 L 254 278 M 106 168 L 254 168',
    waypoints: [
      { n: 1, x: 106, y: 58 },
      { n: 2, x: 106, y: 278 },
      { n: 3, x: 254, y: 58 },
      { n: 4, x: 254, y: 278 },
      { n: 5, x: 180, y: 168 },
    ],
    tip: 'Draw two tall lines from 1 to 2 and 3 to 4, then build a bridge across dot 5.',
  },
  {
    label: 'I',
    word: 'Igloo',
    guidePath: 'M 180 58 L 180 278 M 126 58 L 234 58 M 126 278 L 234 278',
    waypoints: [
      { n: 1, x: 180, y: 58 },
      { n: 2, x: 180, y: 278 },
      { n: 3, x: 234, y: 58 },
      { n: 4, x: 234, y: 278 },
    ],
    tip: 'Draw straight down from 1 to 2, then give I a roof at 3 and shoes at 4.',
  },
  {
    label: 'J',
    word: 'Jellyfish',
    guidePath: 'M 220 58 L 220 222 C 220 284 126 284 118 224 M 156 58 L 254 58',
    waypoints: [
      { n: 1, x: 220, y: 58 },
      { n: 2, x: 220, y: 222 },
      { n: 3, x: 118, y: 224 },
    ],
    tip: 'Slide down from dot 1 to dot 2, then hook up gently to dot 3.',
  },
  {
    label: 'K',
    word: 'Kite',
    guidePath: 'M 110 58 L 110 278 M 244 58 L 110 172 L 248 278',
    waypoints: [
      { n: 1, x: 110, y: 58 },
      { n: 2, x: 110, y: 278 },
      { n: 3, x: 244, y: 58 },
      { n: 4, x: 248, y: 278 },
    ],
    tip: 'Stand tall from 1 to 2, then kick from dot 3 into the middle and out to dot 4.',
  },
  {
    label: 'L',
    word: 'Leaf',
    guidePath: 'M 118 58 L 118 278 L 246 278',
    waypoints: [
      { n: 1, x: 118, y: 58 },
      { n: 2, x: 118, y: 278 },
      { n: 3, x: 246, y: 278 },
    ],
    tip: 'Go straight down from dot 1 to dot 2, then across to dot 3.',
  },
  {
    label: 'M',
    word: 'Moon',
    guidePath: 'M 84 278 L 118 58 L 180 186 L 242 58 L 276 278',
    waypoints: [
      { n: 1, x: 84, y: 278 },
      { n: 2, x: 118, y: 58 },
      { n: 3, x: 180, y: 186 },
      { n: 4, x: 242, y: 58 },
      { n: 5, x: 276, y: 278 },
    ],
    tip: 'Climb up to 2, dip down to 3, climb back to 4, and slide down to 5.',
  },
  {
    label: 'N',
    word: 'Nest',
    guidePath: 'M 104 278 L 104 58 L 256 278 L 256 58',
    waypoints: [
      { n: 1, x: 104, y: 278 },
      { n: 2, x: 104, y: 58 },
      { n: 3, x: 256, y: 278 },
      { n: 4, x: 256, y: 58 },
    ],
    tip: 'Go up from 1 to 2, slide across to dot 3, and climb straight up to dot 4.',
  },
  {
    label: 'O',
    word: 'Owl',
    guidePath: 'M 180 58 A 88 110 0 1 1 179.9 58 Z',
    waypoints: [
      { n: 1, x: 180, y: 58 },
      { n: 2, x: 268, y: 168 },
      { n: 3, x: 180, y: 278 },
      { n: 4, x: 92, y: 168 },
    ],
    tip: 'Trace all the way round the oval through dots 1, 2, 3, and 4.',
  },
  {
    label: 'P',
    word: 'Penguin',
    guidePath: 'M 114 58 L 114 278 M 114 58 C 248 58 248 172 114 172',
    waypoints: [
      { n: 1, x: 114, y: 58 },
      { n: 2, x: 114, y: 278 },
      { n: 3, x: 214, y: 115 },
    ],
    tip: 'Go straight down from 1 to 2, then draw a top loop around dot 3.',
  },
  {
    label: 'Q',
    word: 'Queen',
    guidePath: 'M 180 58 A 86 106 0 1 1 179.9 58 Z M 196 208 L 266 280',
    waypoints: [
      { n: 1, x: 180, y: 58 },
      { n: 2, x: 266, y: 164 },
      { n: 3, x: 94, y: 164 },
      { n: 4, x: 266, y: 280 },
    ],
    tip: 'Draw the big circle around 1, 2, and 3, then add a little tail to dot 4.',
  },
  {
    label: 'R',
    word: 'Rainbow',
    guidePath: 'M 110 58 L 110 278 M 110 58 C 242 58 242 168 110 168 L 246 278',
    waypoints: [
      { n: 1, x: 110, y: 58 },
      { n: 2, x: 110, y: 278 },
      { n: 3, x: 210, y: 113 },
      { n: 4, x: 246, y: 278 },
    ],
    tip: 'Draw down from 1 to 2, loop round dot 3, and kick a leg out to dot 4.',
  },
  {
    label: 'S',
    word: 'Sun',
    guidePath:
      'M 234 90 C 202 48 112 58 114 114 C 116 164 246 166 246 222 C 246 280 144 286 112 246',
    waypoints: [
      { n: 1, x: 234, y: 90 },
      { n: 2, x: 114, y: 114 },
      { n: 3, x: 246, y: 222 },
      { n: 4, x: 112, y: 246 },
    ],
    tip: 'Wiggle like a friendly snake from 1 around 2, curving past 3 to dot 4.',
  },
  {
    label: 'T',
    word: 'Turtle',
    guidePath: 'M 94 58 L 266 58 M 180 58 L 180 278',
    waypoints: [
      { n: 1, x: 94, y: 58 },
      { n: 2, x: 266, y: 58 },
      { n: 3, x: 180, y: 278 },
    ],
    tip: 'Draw across the top from dot 1 to dot 2, then straight down to dot 3.',
  },
  {
    label: 'U',
    word: 'Umbrella',
    guidePath: 'M 106 58 L 106 202 C 106 288 254 288 254 202 L 254 58',
    waypoints: [
      { n: 1, x: 106, y: 58 },
      { n: 2, x: 180, y: 268 },
      { n: 3, x: 254, y: 58 },
    ],
    tip: 'Slide down from dot 1, curve smoothly past dot 2, and climb up to dot 3.',
  },
  {
    label: 'V',
    word: 'Violin',
    guidePath: 'M 98 58 L 180 278 L 262 58',
    waypoints: [
      { n: 1, x: 98, y: 58 },
      { n: 2, x: 180, y: 278 },
      { n: 3, x: 262, y: 58 },
    ],
    tip: 'Slide down to a pointy valley at dot 2, then climb straight up to dot 3.',
  },
  {
    label: 'W',
    word: 'Whale',
    guidePath: 'M 80 58 L 122 278 L 180 148 L 238 278 L 280 58',
    waypoints: [
      { n: 1, x: 80, y: 58 },
      { n: 2, x: 122, y: 278 },
      { n: 3, x: 180, y: 148 },
      { n: 4, x: 238, y: 278 },
      { n: 5, x: 280, y: 58 },
    ],
    tip: 'Go down to 2, up to 3, down to 4, and all the way up to dot 5!',
  },
  {
    label: 'X',
    word: 'Xylophone',
    guidePath: 'M 102 58 L 258 278 M 258 58 L 102 278',
    waypoints: [
      { n: 1, x: 102, y: 58 },
      { n: 2, x: 258, y: 278 },
      { n: 3, x: 258, y: 58 },
      { n: 4, x: 102, y: 278 },
    ],
    tip: 'Cross two big slanted lines from 1 to 2 and from 3 to 4.',
  },
  {
    label: 'Y',
    word: 'Yarn',
    guidePath: 'M 100 58 L 180 166 L 260 58 M 180 166 L 180 278',
    waypoints: [
      { n: 1, x: 100, y: 58 },
      { n: 2, x: 260, y: 58 },
      { n: 3, x: 180, y: 166 },
      { n: 4, x: 180, y: 278 },
    ],
    tip: 'Draw a V from 1 and 2 meeting at dot 3, then straight down to dot 4.',
  },
  {
    label: 'Z',
    word: 'Zebra',
    guidePath: 'M 100 58 L 260 58 L 100 278 L 260 278',
    waypoints: [
      { n: 1, x: 100, y: 58 },
      { n: 2, x: 260, y: 58 },
      { n: 3, x: 100, y: 278 },
      { n: 4, x: 260, y: 278 },
    ],
    tip: 'Zip across from 1 to 2, zig down to dot 3, and zag across to dot 4!',
  },
];
