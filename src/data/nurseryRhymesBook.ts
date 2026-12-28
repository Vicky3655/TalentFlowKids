export type RhymeCategory =
  | 'classic-rhymes'
  | 'counting-songs'
  | 'fingerplays'
  | 'movement-games';

export type InteractiveRhymeMode =
  | 'countdown-frogs'
  | 'countdown-ladybugs'
  | 'countdown-monkeys'
  | 'countdown-jellyfish'
  | 'numbers-1-10'
  | 'numbers-1-20'
  | 'colors-movement'
  | 'wearing-colors'
  | 'finger-family'
  | 'name-syllables'
  | 'cookie-jar'
  | 'kittens-qa'
  | 'blackbirds'
  | 'personalized-rain';

export interface RhymeStanza {
  lines: string[];
  actionCue?: string;
  voiceStyle?: string;
  label?: string;
}

export interface NurseryRhymeCard {
  id: string;
  cardNumber: number;
  pageNumber: number;
  title: string;
  category: RhymeCategory;
  motif: string;
  tuneNote?: string;
  optionalNote?: string;
  interactiveMode?: InteractiveRhymeMode;
  discussionQuestions?: string[];
  stanzas: RhymeStanza[];
}

export const RHYME_CATEGORIES: { id: 'all' | RhymeCategory; label: string }[] = [
  { id: 'all', label: 'All 57' },
  { id: 'classic-rhymes', label: 'Classic Rhymes' },
  { id: 'counting-songs', label: 'Counting' },
  { id: 'fingerplays', label: 'Fingerplays' },
  { id: 'movement-games', label: 'Movement' },
];

export const NURSERY_RHYMES_BOOK: NurseryRhymeCard[] = [
  {
    id: 'hickory-dickory-dock',
    cardNumber: 1,
    pageNumber: 2,
    title: 'Hickory Dickory Dock',
    category: 'classic-rhymes',
    motif: 'clock',
    stanzas: [
      {
        label: 'Verse 1',
        lines: [
          'Hickory, dickory, dock',
          'The mouse ran up the clock.',
          'The clock struck one',
          'The mouse ran down',
          'Hickory, dickory, dock.',
        ],
        actionCue: 'Walk two fingers up your arm, clap once on "one", then wiggle fingers down.',
      },
      {
        label: 'Verse 2',
        lines: [
          'Hickory, dickory, dock',
          'The mouse ran up the clock.',
          'The clock struck two',
          'And down he flew',
          'Hickory, dickory, dock.',
        ],
        actionCue: 'Walk two fingers up again, clap twice for "two", and flutter hands down.',
      },
    ],
  },
  {
    id: 'hey-diddle-diddle',
    cardNumber: 2,
    pageNumber: 3,
    title: 'Hey Diddle Diddle',
    category: 'classic-rhymes',
    motif: 'moon',
    stanzas: [
      {
        label: 'Verse 1',
        lines: [
          'Hey diddle diddle, the cat and the fiddle',
          'The cow jumped over the moon',
          'The little dog laughed to see such fun',
          'And the dish ran away with the spoon!',
        ],
        actionCue: 'Pretend to play a fiddle, jump hands high over the moon, and giggle softly.',
      },
      {
        label: 'Verse 2',
        lines: [
          'Hey diddle diddle, the cat and the fiddle',
          'The cow jumped over the moon',
          'The little dog laughed to see such fun',
          'And the dish ran away with the spoon!',
        ],
      },
    ],
  },
  {
    id: 'hot-cross-buns',
    cardNumber: 3,
    pageNumber: 4,
    title: 'Hot Cross Buns',
    category: 'classic-rhymes',
    motif: 'bread',
    stanzas: [
      {
        lines: [
          'Hot cross buns!',
          'Hot cross buns!',
          'One a penny, two a penny.',
          'Hot cross buns!',
          'If you have no daughters,',
          'Give them to your sons!',
          'One a penny, two a penny.',
          'Hot cross buns!',
        ],
        actionCue: 'Hold up 1 finger for "One a penny" and 2 fingers for "Two a penny".',
      },
    ],
  },
  {
    id: 'jack-and-jill',
    cardNumber: 4,
    pageNumber: 5,
    title: 'Jack & Jill',
    category: 'classic-rhymes',
    motif: 'water',
    stanzas: [
      {
        lines: [
          'Jack and Jill went up a hill,',
          'To fetch a pail of water;',
          'Jack fell down and broke his crown,',
          'And Jill came tumbling after.',
        ],
        actionCue: 'Walk hands up an imaginary hill, then roll hands gently in a circle tumbling down.',
      },
    ],
  },
  {
    id: 'muffin-man',
    cardNumber: 5,
    pageNumber: 6,
    title: 'Muffin Man',
    category: 'classic-rhymes',
    motif: 'muffin',
    stanzas: [
      {
        label: 'Question',
        lines: [
          'Oh, do you know the muffin man,',
          'The muffin man, the muffin man?',
          'Oh, do you know the muffin man,',
          'Who lives on Drury lane?',
        ],
      },
      {
        label: 'Answer',
        lines: [
          'Oh, yes we know the muffin man,',
          'The muffin man, the muffin man.',
          'Oh, yes we know the muffin man,',
          'Who lives on Drury lane.',
        ],
        actionCue: 'Nod your head yes and pretend to hold a tray of warm muffins.',
      },
    ],
  },
  {
    id: 'little-miss-muffet',
    cardNumber: 6,
    pageNumber: 7,
    title: 'Little Miss Muffet',
    category: 'classic-rhymes',
    motif: 'spider',
    stanzas: [
      {
        lines: [
          'Little Miss Muffet sat on her tuffet',
          'Eating her curds and whey',
          'Along came a spider',
          'Sat down beside her',
          'And frightened Miss Muffet away.',
        ],
        actionCue: 'Pretend to eat from a bowl, wiggle spider fingers down beside you, then hop up gently.',
      },
    ],
  },
  {
    id: 'baa-baa-black-sheep',
    cardNumber: 7,
    pageNumber: 8,
    title: 'Baa Baa Black Sheep',
    category: 'classic-rhymes',
    motif: 'sheep',
    stanzas: [
      {
        lines: [
          'Baa, baa, black sheep, have you any wool?',
          'Yes, sir, yes, sir, three bags full.',
          'One for my master, one for my dame,',
          'And one for the little boy who lives down the lane.',
          'Baa, baa, black sheep have you any wool?',
          'Yes, sir, yes, sir, three bags full.',
        ],
        actionCue: 'Hold up 3 fingers for "three bags full" and count 1, 2, 3 bags.',
      },
    ],
  },
  {
    id: 'humpty-dumpty',
    cardNumber: 8,
    pageNumber: 9,
    title: 'Humpty Dumpty',
    category: 'classic-rhymes',
    motif: 'wall',
    stanzas: [
      {
        lines: [
          'Humpty Dumpty sat on a wall.',
          'Humpty Dumpty had a great fall.',
          "All the king's horses and all the King's men",
          'Could not put Humpty together again.',
        ],
        actionCue: 'Sit tall like Humpty on a wall, sway gently, and roll arms down on "great fall".',
      },
    ],
  },
  {
    id: 'one-two-buckle-my-shoe',
    cardNumber: 9,
    pageNumber: 10,
    title: 'One, Two, Buckle My Shoe',
    category: 'counting-songs',
    motif: 'shoe',
    interactiveMode: 'numbers-1-20',
    stanzas: [
      {
        label: '1 to 10',
        lines: [
          'One, two — Buckle my shoe,',
          'Three, four — Open the door,',
          'Five, six — Pick up sticks,',
          'Seven, eight — Lay them straight,',
          'Nine, ten — A good fat hen,',
        ],
        actionCue: 'Tap shoe on 1-2, push door open on 3-4, pick up sticks on 5-6, line them up on 7-8.',
      },
      {
        label: '11 to 20',
        lines: [
          'Eleven, twelve — Dig and delve,',
          'Thirteen, fourteen — Maids a-courting,',
          'Fifteen, sixteen — Maids in the kitchen,',
          'Seventeen, eighteen — Maids a-waiting,',
          "Nineteen, twenty — My plate's empty.",
        ],
        actionCue: 'Dig with an imaginary shovel on 11-12 and show an empty plate on 19-20.',
      },
    ],
  },
  {
    id: 'old-mother-hubbard',
    cardNumber: 10,
    pageNumber: 11,
    title: 'Old Mother Hubbard',
    category: 'classic-rhymes',
    motif: 'dog',
    stanzas: [
      {
        lines: [
          'Old Mother Hubbard',
          'Went to the cupboard',
          'To get her poor dog a bone.',
          'When she got there',
          'The cupboard was bare',
          'So the poor little dog had none.',
        ],
        actionCue: 'Open an imaginary cupboard door and spread hands wide to show it is empty.',
      },
    ],
  },
  {
    id: 'little-boy-blue',
    cardNumber: 11,
    pageNumber: 12,
    title: 'Little Boy Blue',
    category: 'classic-rhymes',
    motif: 'horn',
    stanzas: [
      {
        lines: [
          'Little boy blue come blow up your horn.',
          "The sheep's in the meadow,",
          "The cow's in the corn.",
          'But where is the boy who looks after the sheep?',
          "He's under the haystack,",
          'Fast asleep.',
        ],
        actionCue: 'Cup hands like a horn to blow, then rest your cheek on folded hands fast asleep.',
      },
    ],
  },
  {
    id: 'peter-peter-pumpkin-eater',
    cardNumber: 12,
    pageNumber: 13,
    title: 'Peter Peter Pumpkin Eater',
    category: 'classic-rhymes',
    motif: 'pumpkin',
    stanzas: [
      {
        lines: [
          'Peter Peter pumpkin eater,',
          "Had a wife and couldn't keep her!",
          'He put her in a pumpkin shell,',
          'And there he kept her very well!',
        ],
        actionCue: 'Make a big round pumpkin shape with both arms.',
      },
    ],
  },
  {
    id: 'jack-be-nimble',
    cardNumber: 13,
    pageNumber: 14,
    title: 'Jack Be Nimble',
    category: 'movement-games',
    motif: 'candle',
    stanzas: [
      {
        lines: [
          'Jack be nimble,',
          'Jack be quick,',
          'Jack jump over',
          'The candlestick.',
        ],
        actionCue: 'Stand tall, hold one finger up as a candle, and give one big jump on "jump over".',
      },
    ],
  },
  {
    id: 'little-bo-peep',
    cardNumber: 14,
    pageNumber: 15,
    title: 'Little Bo Peep',
    category: 'classic-rhymes',
    motif: 'sheep',
    stanzas: [
      {
        lines: [
          'Little Bo-Peep has lost her sheep,',
          "And can't tell where to find them;",
          "Leave them alone, and they'll come home,",
          'And bring their tails behind them.',
        ],
        actionCue: 'Shade your eyes looking left and right for lost sheep, then wiggle a pretend tail.',
      },
    ],
  },
  {
    id: 'diddle-diddle-dumpling',
    cardNumber: 15,
    pageNumber: 16,
    title: 'Diddle Diddle Dumpling',
    category: 'classic-rhymes',
    motif: 'socks',
    stanzas: [
      {
        lines: [
          'Diddle diddle dumpling, my son John',
          'Went to bed with his breeches on;',
          'One sock off, and one sock on,',
          'Diddle diddle dumpling, my son John.',
        ],
        actionCue: 'Point to one foot with a sock off and the other foot with a sock on.',
      },
    ],
  },
  {
    id: 'little-jack-horner',
    cardNumber: 16,
    pageNumber: 17,
    title: 'Little Jack Horner',
    category: 'classic-rhymes',
    motif: 'pie',
    stanzas: [
      {
        lines: [
          'Little Jack Horner sat in the corner',
          'Eating his Christmas pie,',
          'He put in his thumb and pulled out a plum',
          'And said "What a good boy am I!"',
        ],
        actionCue: 'Dip your thumb in an imaginary pie and hold up a sweet plum!',
      },
    ],
  },
  {
    id: 'old-king-cole',
    cardNumber: 17,
    pageNumber: 18,
    title: 'Old King Cole',
    category: 'classic-rhymes',
    motif: 'crown',
    stanzas: [
      {
        lines: [
          'Old King Cole was a merry old soul, and a merry old soul was he;',
          'He called for his pipe in the middle of the night',
          'And he called for his fiddlers three.',
          'Every fiddler had a fine fiddle, and a very fine fiddle had he;',
          "Oh there's none so rare as can compare",
          'With King Cole and his fiddlers three.',
        ],
        actionCue: 'Hold up 3 fingers for the fiddlers three and pretend to play a fine fiddle.',
      },
    ],
  },
  {
    id: 'mary-mary-quite-contrary',
    cardNumber: 18,
    pageNumber: 19,
    title: 'Mary Mary Quite Contrary',
    category: 'classic-rhymes',
    motif: 'flower',
    stanzas: [
      {
        lines: [
          'Mary Mary quite contrary,',
          'How does your garden grow?',
          'With silver bells and cockle shells',
          'And pretty maids all in a row.',
        ],
        actionCue: 'Pretend to water flowers in a neat row across the garden.',
      },
    ],
  },
  {
    id: 'georgie-porgie-pudding-pie',
    cardNumber: 19,
    pageNumber: 20,
    title: 'Georgie Porgie Pudding Pie',
    category: 'classic-rhymes',
    motif: 'pie',
    stanzas: [
      {
        lines: [
          'Georgie porgie pudding pie,',
          'Kissed the girls and made them cry.',
          'When the boys came out to play,',
          'Georgie porgie ran away.',
        ],
        actionCue: 'Walk fingers swiftly across your lap on "ran away".',
      },
    ],
  },
  {
    id: 'sing-a-song-of-sixpence',
    cardNumber: 20,
    pageNumber: 21,
    title: 'Sing a Song of Sixpence',
    category: 'classic-rhymes',
    motif: 'bird',
    stanzas: [
      {
        label: 'Part 1 — The Pie',
        lines: [
          'Sing a song of sixpence a pocket full of rye,',
          'Four and twenty blackbirds baked in a pie.',
          'When the pie was opened the birds began to sing,',
          "Oh wasn't that a dainty dish to set before the king?",
        ],
        actionCue: 'Cup hands together like a pie, then open fingers wide as the birds flutter out singing.',
      },
      {
        label: 'Part 2 — Counting Money & Honey',
        lines: [
          'The king was in his counting house counting out his money,',
          'The queen was in the parlour eating bread and honey',
          'The maid was in the garden hanging out the clothes,',
          'When down came a blackbird and pecked off her nose!',
        ],
        actionCue: 'Tap gently on your nose when the blackbird flies down!',
      },
    ],
  },
  {
    id: 'tisket-a-tasket',
    cardNumber: 21,
    pageNumber: 22,
    title: 'Tisket, A Tasket',
    category: 'classic-rhymes',
    motif: 'basket',
    stanzas: [
      {
        lines: [
          'A tisket, a tasket, a green and yellow basket.',
          'I wrote a letter to my love,',
          'and on the way I lost it,',
          'I lost it, I lost it,',
          'And on the way I lost it.',
        ],
      },
      {
        lines: [
          'A little boy picked it up,',
          'And put it in his pocket,',
          'his pocket, his pocket,',
          'he put it in his pocket.',
        ],
        actionCue: 'Pretend to drop a letter behind you, pick it up, and tuck it safely in a pocket.',
      },
    ],
  },
  {
    id: 'a-hunting-we-will-go',
    cardNumber: 22,
    pageNumber: 23,
    title: 'A Hunting We Will Go',
    category: 'movement-games',
    motif: 'fox',
    stanzas: [
      {
        lines: [
          'Oh a-hunting we will go,',
          'A-hunting we will go,',
          "We'll catch a little fox,",
          'And put him in a box',
          "And then we'll let him go",
        ],
        actionCue: 'Pat knees in rhythm, cup hands like a box, then open hands wide to let the fox go free.',
      },
    ],
  },
  {
    id: 'london-bridge',
    cardNumber: 23,
    pageNumber: 24,
    title: 'London Bridge',
    category: 'movement-games',
    motif: 'bridge',
    stanzas: [
      {
        lines: [
          'London Bridge is falling down,',
          'Falling down, Falling down.',
          'London Bridge is falling down,',
          'My fair lady.',
        ],
        actionCue: 'Hold arms overhead like a bridge arch, then lower them gently down.',
      },
    ],
  },
  {
    id: 'mary-had-a-little-lamb',
    cardNumber: 24,
    pageNumber: 25,
    title: 'Mary Had a Little Lamb',
    category: 'classic-rhymes',
    motif: 'lamb',
    stanzas: [
      {
        label: 'Verse 1 & 2',
        lines: [
          'Mary had a little lamb, little lamb, little lamb,',
          'Mary had a little lamb, its fleece was white as snow.',
          'And everywhere that Mary went, Mary went, Mary went,',
          'and everywhere that Mary went, the lamb was sure to go.',
        ],
      },
      {
        label: 'Verse 3 & 4 — At School',
        lines: [
          'It followed her to school one day, school one day, school one day,',
          'It followed her to school one day, which was against the rules.',
          'It made the children laugh and play, laugh and play, laugh and play,',
          'it made the children laugh and play to see a lamb at school.',
        ],
      },
      {
        label: 'Verse 5 & 6 — Waiting Near',
        lines: [
          'And so the teacher turned it out, turned it out, turned it out,',
          'And so the teacher turned it out, but still it lingered near,',
          'And waited patiently about, patiently about, patiently about,',
          'And waited patiently about till Mary did appear.',
        ],
      },
      {
        label: 'Verse 7 & 8 — Why?',
        lines: [
          '"Why does the lamb love Mary so?" Love Mary so? Love Mary so?',
          '"Why does the lamb love Mary so," the eager children cry.',
          '"Why, Mary loves the lamb, you know." The lamb, you know, the lamb, you know,',
          '"Why, Mary loves the lamb, you know," the teacher did reply.',
        ],
        actionCue: 'Hug yourself gently at the end to show how much Mary loves her lamb.',
      },
    ],
  },
  {
    id: 'rain-rain-go-away',
    cardNumber: 25,
    pageNumber: 26,
    title: 'Rain Rain Go Away',
    category: 'classic-rhymes',
    motif: 'rain',
    interactiveMode: 'personalized-rain',
    stanzas: [
      {
        lines: [
          'Rain, rain, go away,',
          'Come again another day',
          'Rain, rain, go away,',
          'Little {CHILD_NAME} wants to play.',
        ],
        actionCue: 'Wiggle fingers falling like gentle raindrops, then wave hands toward the clouds.',
      },
    ],
  },
  {
    id: 'little-bunny-foo-foo',
    cardNumber: 26,
    pageNumber: 27,
    title: 'Little Bunny Foo Foo',
    category: 'fingerplays',
    motif: 'bunny',
    stanzas: [
      {
        label: 'Three Chances',
        lines: [
          'Little Bunny Foo Foo,',
          'Hopping through the forest,',
          'Scooping up the field mice,',
          "And Boppin' 'em on the head.",
        ],
        actionCue: 'Make two bunny ears hop, scoop with one hand, and gently bop your fist.',
      },
      {
        label: 'The Good Fairy (Spoken)',
        lines: [
          '(Spoken) And down came the good fairy and she said:',
          '"Little Bunny Foo Foo, I don\'t want to see you',
          "Scooping up the field mice and Boppin' 'em on the head.",
          "I'll give you three chances, and if you don't behave",
          "I'll turn you into a GOON!\"",
        ],
        voiceStyle: 'Playful storybook fairy voice',
        actionCue: 'Wave a pretend fairy wand and hold up 3 fingers for three chances.',
      },
      {
        label: 'Counting Down Chances',
        lines: [
          'The next day same as before except: Two chances...',
          'The next day same as before except: One chance...',
          "Last verse say: 'Little Bunny Foo Foo, I gave you three chances,",
          "POOF Now you're a GOON!'",
        ],
        actionCue: 'Hold up 2 fingers, then 1 finger, then clap softly on "POOF!"',
      },
    ],
  },
  {
    id: 'im-a-little-acorn-brown',
    cardNumber: 27,
    pageNumber: 28,
    title: "I'm a Little Acorn Brown",
    category: 'fingerplays',
    motif: 'acorn',
    stanzas: [
      {
        lines: [
          "I'm a little acorn brown,",
          'Lying on the cold, hard ground,',
          'Someone came and stepped on me,',
          "Now I'm as cracked as I can be.",
          "I'm a nut. (Clap, clap)",
          "I'm a nut. (Clap, clap)",
        ],
        actionCue: 'Curl into a tiny acorn, then give two cheerful claps on each "(Clap, clap)"!',
      },
    ],
  },
  {
    id: 'this-little-piggy',
    cardNumber: 28,
    pageNumber: 29,
    title: 'This Little Piggy',
    category: 'fingerplays',
    motif: 'piggy',
    stanzas: [
      {
        lines: [
          'This Little Piggy, went to market',
          'This Little Piggy, stayed home',
          'This Little Piggy, had roast beef',
          'This Little Piggy, had none',
          'But this little Piggy, cried wee wee wee',
          'All the way home',
        ],
        actionCue: 'Gently wiggle one finger (or toe!) for each piggy, tickling softly on "wee wee wee"!',
      },
    ],
  },
  {
    id: 'lavendars-blue',
    cardNumber: 29,
    pageNumber: 30,
    title: "Lavendar's Blue",
    category: 'classic-rhymes',
    motif: 'lavender',
    stanzas: [
      {
        label: 'Part 1',
        lines: [
          "Lavender's blue, dilly dilly, lavender's green,",
          'When I am king, dilly, dilly, you shall be queen.',
          'Who told you so, dilly, dilly, who told you so?',
          "'Twas my own heart, dilly, dilly, that told me so.",
        ],
        voiceStyle: 'Soft, soothing lullaby preschool teacher voice',
      },
      {
        label: 'Part 2 — In the Fields',
        lines: [
          'Call up your men, dilly, dilly, set them to work',
          'Some with a rake, dilly, dilly, some with a fork.',
          'Some to make hay, dilly, dilly, some to thresh corn.',
          'While you and I, dilly, dilly, keep ourselves warm.',
        ],
      },
      {
        label: 'Part 3 — Singing & Dancing',
        lines: [
          "Lavender's green, dilly, dilly, Lavender's blue,",
          'If you love me, dilly, dilly, I will love you.',
          'Let the birds sing, dilly, dilly, And the lambs play;',
          "We shall be safe, dilly, dilly, out of harm's way.",
        ],
      },
      {
        label: 'Part 4',
        lines: [
          'I love to dance, dilly, dilly, I love to sing;',
          "When I am queen, dilly, dilly, You'll be my king.",
          'Who told me so, dilly, dilly, Who told me so?',
          'I told myself, dilly, dilly, I told me so.',
        ],
        actionCue: 'Sway gently from side to side like lavender blowing in a summer breeze.',
      },
    ],
  },
  {
    id: 'fuzzy-wuzzy',
    cardNumber: 30,
    pageNumber: 31,
    title: 'Fuzzy Wuzzy',
    category: 'classic-rhymes',
    motif: 'bear',
    stanzas: [
      {
        lines: [
          'Fuzzy Wuzzy was a bear',
          'Fuzzy Wuzzy had no hair!',
          'Fuzzy Wuzzy',
          "Wasn't very fuzzy was he?",
        ],
        actionCue: 'Make round bear ears above your head and pat your head smoothly with a smile.',
      },
    ],
  },
  {
    id: 'do-your-ears-hang-low',
    cardNumber: 31,
    pageNumber: 32,
    title: 'Do Your Ears Hang Low',
    category: 'movement-games',
    motif: 'ears',
    stanzas: [
      {
        label: 'Verse 1 — Ears',
        lines: [
          'Do your ears hang low? Do they wobble to and fro?',
          'Can you tie them in a knot? Can you tie them in a bow?',
          "Can you throw them o'er your shoulder like a Continental Soldier?",
          'Do your ears hang low?',
        ],
        actionCue: 'Flop hands beside your ears, tie an imaginary bow, and toss them over your shoulder!',
      },
      {
        label: 'Verse 2 — Tongue',
        lines: [
          'Does your tongue hang down? Does it flop all around?',
          'Can you tie it in a knot? Can you tie it in a bow?',
          "Can you throw it o'er your shoulder like a Continental Soldier?",
          'Does your tongue hang down?',
        ],
      },
      {
        label: 'Verse 3 — Nose',
        lines: [
          'Does your nose hang low? Does it wiggle to and fro?',
          'Can you tie it in a knot? Can you tie it in a bow?',
          "Can you throw it o'er your shoulder like a Continental Soldier?",
          'Does your nose hang low?',
        ],
      },
      {
        label: 'Verse 4 — Eyes',
        lines: [
          'Do your eyes pop out? Do they bounce all about?',
          'Can you tie them in a knot? Can you tie them in a bow?',
          "Can you throw them o'er your shoulder like a Continental Soldier?",
          'Do your eyes pop out?',
        ],
        actionCue: 'Point gently to your nose and blink your eyes softly with each verse.',
      },
    ],
  },
  {
    id: 'hush-little-baby',
    cardNumber: 32,
    pageNumber: 33,
    title: 'Hush Little Baby',
    category: 'classic-rhymes',
    motif: 'baby',
    stanzas: [
      {
        label: 'Part 1',
        lines: [
          "Hush, little baby, don't say a word,",
          "Mama's going to buy you a mockingbird.",
          "If that mockingbird won't sing,",
          "Mama's going to buy you a diamond ring.",
          'If that diamond ring turns brass,',
          "Mama's going to buy you a looking glass.",
        ],
        voiceStyle: 'Very soft, calm bedtime lullaby teacher voice',
      },
      {
        label: 'Part 2',
        lines: [
          'If that looking glass gets broke,',
          "Mama's going to buy you a billy goat.",
          "If that billy goat won't pull,",
          "Mama's going to buy you a cart & bull.",
          'If that cart and bull turn over,',
          "Mama's going to buy you a dog named Rover.",
        ],
        voiceStyle: 'Very soft, calm bedtime lullaby teacher voice',
      },
      {
        label: 'Part 3',
        lines: [
          "If that dog named Rover won't bark,",
          "Mama's going to buy you a horse and cart.",
          'If that horse and cart fall down,',
          "You'll still be the sweetest little boy in town.",
          "So hush little baby, don't you cry,",
          'Daddy loves you and so do I.',
        ],
        voiceStyle: 'Very soft, calm bedtime lullaby teacher voice',
        actionCue: 'Rock gently from side to side like cradling a sleepy baby.',
      },
    ],
  },
  {
    id: '3-little-kittens',
    cardNumber: 33,
    pageNumber: 34,
    title: '3 Little Kittens',
    category: 'movement-games',
    motif: 'kittens',
    interactiveMode: 'kittens-qa',
    optionalNote: 'Song & story activity: Kittens and Mittens (act out heavy vs. light movements).',
    discussionQuestions: [
      'What did the kittens lose?',
      'Who found the mittens?',
      'Where were the mittens?',
    ],
    stanzas: [
      {
        label: 'Story & Movement Guide',
        lines: [
          'Listen to the song, Kittens and Mittens.',
          'Ask the children questions about the song:',
          'What did the kittens lose? Who found the mittens? Where were the mittens?',
        ],
        actionCue: 'Pretend to search softly for mittens, then put on cozy mittens and stretch your paws!',
      },
      {
        label: 'Heavy & Light Movements',
        lines: [
          'Using Kittens and Mittens, create movements to go with each section of the song.',
          'The minor section should have some type of ponderous, heavy movement,',
          'and the chorus needs light and gentle movements.',
          'Have children act out the story.',
        ],
        actionCue: 'Stomp slowly like heavy muddy boots on the minor section, then tiptoe lightly on the chorus.',
      },
    ],
  },
  {
    id: 'this-old-man',
    cardNumber: 34,
    pageNumber: 35,
    title: 'This Old Man',
    category: 'counting-songs',
    motif: 'cane',
    interactiveMode: 'numbers-1-10',
    stanzas: [
      {
        label: 'Verse 1 & 2',
        lines: [
          'This old man, he played one, He played knickknack on my thumb',
          'With a knickknack patty whack, give a dog a bone, This old man came rolling home.',
          'This old man, he played two, He played knickknack on my shoe',
          'With a knickknack patty whack, give a dog a bone, This old man came rolling home.',
        ],
        actionCue: 'Tap your thumb on 1, tap your shoe on 2, and roll hands in circles coming home!',
      },
      {
        label: 'Verses 3 to 10',
        lines: [
          '...three... on my knee...',
          '...four... on my door...',
          '...five... on my hive...',
          '...six... on my sticks...',
          '...seven... up to heaven...',
          '...eight... on my gate...',
          '...nine... all the time...',
          '...ten... once again...',
        ],
        actionCue: 'Tap the number buttons below to sing and act out every number from 1 to 10!',
      },
    ],
  },
  {
    id: 'three-blind-mice',
    cardNumber: 35,
    pageNumber: 36,
    title: 'Three Blind Mice',
    category: 'classic-rhymes',
    motif: 'mice',
    stanzas: [
      {
        lines: [
          'Three blind mice, three blind mice',
          'See how they run, see how they run',
          "They all ran after the farmer's wife",
          'She cut off their tails with a carving knife',
          'Did ever see such a sight in your life',
          'As three blind mice',
        ],
        actionCue: 'Hold up 3 fingers and scamper fingers gently across your knees.',
      },
    ],
  },
  {
    id: 'brother-john',
    cardNumber: 36,
    pageNumber: 37,
    title: 'Brother John',
    category: 'classic-rhymes',
    motif: 'bell',
    stanzas: [
      {
        lines: [
          'Are you sleeping, are you sleeping,',
          'Brother John, brother John',
          'Morning bells are ringing,',
          'Morning bells are ringing,',
          'Ding-dang-dong, ding-dang-dong.',
        ],
        voiceStyle: 'Gentle, calm singing preschool teacher voice',
        actionCue: 'Rest hands under your cheek for sleeping, then pull an imaginary bell rope: ding-dang-dong!',
      },
    ],
  },
  {
    id: 'itsy-bitsy-spider',
    cardNumber: 37,
    pageNumber: 38,
    title: 'Itsy Bitsy Spider',
    category: 'fingerplays',
    motif: 'spider',
    stanzas: [
      {
        lines: [
          'The Itsy Bitsy spider climbed up the water spout',
          'Down came the rain and washed the spider out',
          'Out came the sun and dried up all the rain',
          'and the Itsy Bitsy spider went up the spout again!',
        ],
        actionCue: 'Touch thumb to opposite pointer finger climbing up, wiggle fingers down for rain, make a big circle sun, and climb up again!',
      },
    ],
  },
  {
    id: 'i-hear-thunder',
    cardNumber: 38,
    pageNumber: 39,
    title: 'I Hear Thunder',
    category: 'fingerplays',
    motif: 'rain',
    tuneNote: 'Tune of Where is Thumbkin?',
    stanzas: [
      {
        lines: [
          'I hear thunder!',
          'I hear thunder!',
          "Oh! don't you? Oh! don't you?",
          'Pitter, patter raindrops,',
          'Pitter, patter raindrops,',
          "I'm wet through!",
          "I'm wet through!",
        ],
        actionCue: 'Drum gently on your lap for thunder, tap fingertips for pitter-patter raindrops, and shake out your hands!',
      },
    ],
  },
  {
    id: 'twinkle-twinkle-little-star',
    cardNumber: 39,
    pageNumber: 40,
    title: 'Twinkle Twinkle Little Star',
    category: 'classic-rhymes',
    motif: 'star',
    stanzas: [
      {
        lines: [
          'Twinkle twinkle little star,',
          'how I wonder what you are',
          'Up above the world so high,',
          'like a diamond in the sky',
          'Twinkle twinkle little star,',
          'how I wonder what you are!',
        ],
        voiceStyle: 'Soft, warm, soothing bedtime song voice',
        actionCue: 'Open and close fingers slowly like twinkling stars, then make a diamond shape with thumbs and pointer fingers.',
      },
    ],
  },
  {
    id: 'three-jelly-fish',
    cardNumber: 40,
    pageNumber: 41,
    title: 'Three Jelly Fish',
    category: 'counting-songs',
    motif: 'jellyfish',
    interactiveMode: 'countdown-jellyfish',
    optionalNote: 'Optional – make finger/stick puppets or felt board pieces',
    stanzas: [
      {
        label: 'Counting Down (3 to 0)',
        lines: [
          'Three jelly fish, Three jelly fish,',
          'Three jelly fish sitting on a rock.',
          'One jumped off! Splash!',
          'Two jelly fish... One jelly fish...',
        ],
        actionCue: 'Hold up 3 fingers and let one splash softly down each time!',
      },
      {
        label: 'Climbing Back Up (0 to 3)',
        lines: [
          'No jelly fish, No jelly fish,',
          'No jelly fish sitting on a rock.',
          'One climbed up! Hooray!',
          'One jelly fish... Two jelly fish... Three jelly fish...',
        ],
        actionCue: 'Show empty hands for 0, then climb fingers back onto the rock 1, 2, 3! Hooray!',
      },
    ],
  },
  {
    id: 'open-shut-them',
    cardNumber: 41,
    pageNumber: 42,
    title: 'Open Shut Them',
    category: 'fingerplays',
    motif: 'hands',
    stanzas: [
      {
        label: 'Part 1 — Up to Your Chin',
        lines: [
          'Open, shut them, open shut them, give a little clap.',
          'Open, shut them, open shut them, put them in your lap.',
          'Creep them, crawl them, creep them, crawl them,',
          'Right up to your chin.',
          'Open wide your little mouth, But do not let them in!',
        ],
        actionCue: 'Open and close hands, clap, rest in lap, creep fingers to your chin, then hide hands behind you!',
      },
      {
        label: 'Part 2 — Down to Your Toes',
        lines: [
          'Creep them, crawl them, creep them, crawl them, Right down to your toes.',
          'Let them fly up in the air and, Bop you on the nose.',
          'Open, shut them, open shut them, give a little clap.',
          'Open, shut them, open shut them, put them in your lap.',
        ],
        actionCue: 'Crawl fingers to toes, float up gently to boop your nose, clap, and rest hands in your lap.',
      },
    ],
  },
  {
    id: 'five-green-and-speckled-frogs',
    cardNumber: 42,
    pageNumber: 43,
    title: '5 Green & Speckled Frogs',
    category: 'counting-songs',
    motif: 'frog',
    interactiveMode: 'countdown-frogs',
    optionalNote: 'Optional – make finger/stick puppets or felt board pieces',
    stanzas: [
      {
        lines: [
          'Five green and speckled frogs,',
          'Sat on a mossy log,',
          'Eating some most delicious bugs. Yum! Yum!',
          'One jumped into the pool,',
          'Where it was nice and cool,',
          'Now there are four green speckled frogs!',
        ],
        actionCue: 'Hold 5 fingers on your arm like frogs on a log, rub your tummy for Yum! Yum!, and hop 1 finger into the pool.',
      },
    ],
  },
  {
    id: 'five-little-ladybugs',
    cardNumber: 43,
    pageNumber: 44,
    title: '5 Little Ladybugs',
    category: 'counting-songs',
    motif: 'ladybug',
    interactiveMode: 'countdown-ladybugs',
    optionalNote: 'Optional – make finger/stick puppets or felt board pieces',
    stanzas: [
      {
        label: '5 down to 3',
        lines: [
          'Five little ladybugs climbing up a door',
          'One flew away then there were four',
          'Four little ladybugs sitting on a tree',
          'One flew away then there were three',
        ],
      },
      {
        label: '3 down to None',
        lines: [
          'Three little ladybugs landed on a shoe',
          'One flew away then there were two',
          'Two little ladybugs looking for some fun',
          'One flew away and then there was one',
          'One little ladybug sitting in the sun',
          'She flew away and then there were none.',
        ],
        actionCue: 'Hold up 5 fingers and flutter one ladybug hand away at the end of every verse!',
      },
    ],
  },
  {
    id: 'grandmothers-glasses',
    cardNumber: 44,
    pageNumber: 45,
    title: "Grandmother's Glasses",
    category: 'fingerplays',
    motif: 'glasses',
    stanzas: [
      {
        label: "Verse 1 — Grandma (High-pitched voice)",
        lines: [
          "These are Grandma's glasses.",
          "This is Grandma's hat.",
          'And this is the way she folds her hands',
          'And lays them in her lap.',
        ],
        voiceStyle: 'Gentle, cheerful, higher-pitched Grandma storytelling voice',
        actionCue:
          'Make "glasses" over eyes with fingers; place hands close together over head; clasp hands together; place hands in lap.',
      },
      {
        label: 'Verse 2 — Grandpa (Deep, low voice)',
        lines: [
          "These are Grandpa's glasses.",
          "This is Grandpa's hat.",
          'And this is the way he folds his arms',
          'And takes a little nap.',
        ],
        voiceStyle: 'Warm, deep, low Grandpa storytelling voice',
        actionCue:
          'Make "glasses" over eyes with fingers; place hands farther apart over head; cross arms; place head on arms, as if sleeping.',
      },
    ],
  },
  {
    id: 'the-little-turtle',
    cardNumber: 45,
    pageNumber: 46,
    title: 'The Little Turtle',
    category: 'fingerplays',
    motif: 'turtle',
    stanzas: [
      {
        label: 'Part 1 — Swimming & Climbing',
        lines: [
          'I had a little turtle.',
          'He lived inside a box.',
          'He swam in the water.',
          'He climbed on the rocks.',
        ],
        actionCue:
          'Cup one hand slightly to make a shell; cover shell with other hand; move both arms swimming; move arms climbing.',
      },
      {
        label: 'Part 2 — Snapping!',
        lines: [
          'He snapped at a mosquito.',
          'He snapped at a flea.',
          'He snapped at a minnow.',
          'And he snapped at me.',
        ],
        actionCue: 'Make a gentle snapping motion with one hand for mosquito, flea, minnow, and me!',
      },
      {
        label: 'Part 3 — Catching',
        lines: [
          'He caught the mosquito.',
          'He caught the flea.',
          'He caught the minnow.',
          "But he didn't catch me.",
        ],
        actionCue:
          'Snatch the imaginary bug for mosquito, flea, and minnow; then shake your head and wag your finger on "didn\'t catch me"!',
      },
    ],
  },
  {
    id: 'apple-tree',
    cardNumber: 46,
    pageNumber: 47,
    title: 'Apple Tree',
    category: 'movement-games',
    motif: 'apple',
    stanzas: [
      {
        lines: [
          'Way up high in the apple tree',
          'Two little apples smiled at me',
          'I shook that tree as hard as I could',
          'Down came the apples',
          'Mmmm, they were good!',
        ],
        actionCue:
          'Stretch arms high with hands open; close hands into apple fists; shake the tree; bring fists down; rub your stomach on "Mmmm, they were good!"',
      },
    ],
  },
  {
    id: 'groundhog',
    cardNumber: 47,
    pageNumber: 48,
    title: 'Groundhog',
    category: 'movement-games',
    motif: 'groundhog',
    tuneNote: 'Sung to the tune of "I\'m a Little Teapot". Can use with stick puppets.',
    stanzas: [
      {
        lines: [
          "I'm a little groundhog, furry and brown",
          "I'm popping up to look around",
          'If I see my shadow down I go',
          '6 more weeks of winter..... Oh No!',
        ],
        actionCue:
          'Squat and jump up; look around with hand over eyes; hold up 6 fingers; touch hand to forehead on "Oh No!"',
      },
    ],
  },
  {
    id: 'i-wiggle',
    cardNumber: 48,
    pageNumber: 49,
    title: 'I Wiggle',
    category: 'movement-games',
    motif: 'wiggle',
    stanzas: [
      {
        lines: [
          'I wiggle my fingers',
          'I wiggle my toes',
          'I wiggle my shoulders',
          'I wiggle my nose',
          'Now the wiggles are out of me',
          'And I am as still as still can be',
        ],
        actionCue:
          'Wiggle fingers, wiggle toes or feet, shrug shoulders, scrunch nose, then sit completely calm and still.',
      },
    ],
  },
  {
    id: 'five-little-monkeys',
    cardNumber: 49,
    pageNumber: 50,
    title: 'Five Little Monkeys',
    category: 'counting-songs',
    motif: 'monkey',
    interactiveMode: 'countdown-monkeys',
    stanzas: [
      {
        label: 'Swinging & Teasing',
        lines: [
          'Five little monkeys swinging on a tree',
          'Teasing Mr. Alligator, "can\'t catch me, can\'t catch me"',
        ],
        actionCue: 'Fingers extended swinging back and forth; shake head and wag finger saying "no, no".',
      },
      {
        label: 'Along Came Mr. Alligator (Whisper & SNAP!)',
        lines: [
          'Along came Mr. Alligator quiet as can be and...',
          'SNAP!',
          'Four little monkeys swinging on a tree...',
          'Three little monkeys... Two little monkeys... One little monkey swinging on a tree...',
        ],
        voiceStyle: 'Quiet gentle whisper for Mr. Alligator, followed by a cheerful playful clap on SNAP',
        actionCue: 'Whisper making a "SSSHHH" motion, then clap hands together like an alligator mouth on SNAP!',
      },
    ],
  },
  {
    id: 'if-youre-wearing-red-today',
    cardNumber: 50,
    pageNumber: 51,
    title: "If You're Wearing Red Today",
    category: 'movement-games',
    motif: 'colors',
    tuneNote: 'Tune: Muffin Man',
    interactiveMode: 'wearing-colors',
    stanzas: [
      {
        lines: [
          "If you're wearing red today,",
          'Red today, red today,',
          "If you're wearing red today,",
          'Stand up and say "Hoo-ray!"',
          '(Repeat: for other colors)',
        ],
        actionCue: 'Tap any color card below to sing for red, blue, green, yellow, orange, or purple!',
      },
    ],
  },
  {
    id: 'two-little-feet',
    cardNumber: 51,
    pageNumber: 52,
    title: 'Two Little Feet',
    category: 'movement-games',
    motif: 'feet',
    stanzas: [
      {
        lines: [
          'Two little feet go stamp, stamp, stamp',
          'Two little hands go clap, clap, clap',
          'One little body stands up straight',
          'One little body goes round and round',
          'One little body sits quietly down.',
        ],
        actionCue: 'Stamp feet, clap hands, stand straight, turn in a calm circle, and sit quietly down.',
      },
    ],
  },
  {
    id: 'hickety-pickety-bumblebee',
    cardNumber: 52,
    pageNumber: 53,
    title: 'Hickety Pickety Bumblebee',
    category: 'fingerplays',
    motif: 'bee',
    interactiveMode: 'name-syllables',
    stanzas: [
      {
        label: 'Name Chant',
        lines: [
          'Hickety pickety bumblebee,',
          'Who can say their name for me?',
          '"{CHILD_NAME}!" (Class repeats "{CHILD_NAME}!")',
        ],
        actionCue: 'Hold up name card for {CHILD_NAME}. Say the name together clearly!',
      },
      {
        label: 'Clap, Snap, Whisper, Mouth',
        lines: [
          'Clap it! (Clap syllables in name)',
          'Snap it! (Snap syllables)',
          'Whisper it! (Whisper name with distinct syllables)',
          'No sound! (Mouth name silently)',
        ],
        actionCue: 'Tap the 4 modes below to say, clap, snap, whisper, and mouth your name!',
      },
    ],
  },
  {
    id: 'here-is-a-bunny',
    cardNumber: 53,
    pageNumber: 54,
    title: 'Here Is a Bunny',
    category: 'fingerplays',
    motif: 'bunny',
    stanzas: [
      {
        lines: [
          'Here is a bunny with ears so funny',
          'Here is a hole in the ground',
          'When a noise he hears, he pricks up his ears',
          'And jumps in the hole in the ground',
        ],
        actionCue:
          'Make bunny ears with two fingers; make a circle hole with other hand; perk ears straight up; tuck bunny fingers into the hole!',
      },
    ],
  },
  {
    id: 'two-little-blackbirds',
    cardNumber: 54,
    pageNumber: 55,
    title: 'Two Little Blackbirds',
    category: 'fingerplays',
    motif: 'blackbird',
    interactiveMode: 'blackbirds',
    stanzas: [
      {
        lines: [
          'Two little blackbirds sitting on the wall,',
          'One named Peter, the other named Paul.',
          'Fly away Peter! Fly away, Paul!',
          'Come back, Peter! Come back, Paul!',
        ],
        actionCue:
          'Hold up one finger of each hand. Hide Peter behind your back, then Paul, then bring Peter and Paul back!',
      },
    ],
  },
  {
    id: 'where-is-thumbkin',
    cardNumber: 55,
    pageNumber: 56,
    title: 'Where Is Thumbkin?',
    category: 'fingerplays',
    motif: 'thumbkin',
    interactiveMode: 'finger-family',
    stanzas: [
      {
        label: 'Thumbkin',
        lines: [
          'Where is Thumbkin? Where is Thumbkin?',
          'Here I am, Here I am;',
          'How are you today sir?',
          'Very well I thank you,',
          'Run away. Run away.',
        ],
        actionCue: 'Hide hands behind back, bring out left thumb then right thumb, wiggle to greet, and hide behind back.',
      },
      {
        label: 'All the Fingers',
        lines: [
          'Where is Pointer?...',
          'Where is Tall man?...',
          'Where is Ring man?...',
          'Where is Pinkie?...',
          'Where is the whole family?...',
        ],
        actionCue: 'Tap any finger puppet button below to sing each finger verse!',
      },
    ],
  },
  {
    id: 'color-movement',
    cardNumber: 56,
    pageNumber: 57,
    title: 'Color Movement',
    category: 'movement-games',
    motif: 'colors',
    interactiveMode: 'colors-movement',
    stanzas: [
      {
        label: 'Red, Blue, Green, Pink',
        lines: [
          'Red.... you put your hands on your head',
          'Blue... you put your hands on your shoe',
          'Green... you\'re going to wash your face clean (pretend to wash face)',
          'Pink.... you\'re going to think, think, think (tap pointer finger against side of head)',
        ],
      },
      {
        label: 'Yellow, Purple, Brown',
        lines: [
          'Yellow... you\'re going to wave to a fellow (wave to a friend)',
          'Purple... make 2 little circles (with both pointer fingers make circles in the air)',
          'Brown.... you\'re going to turn yourself around & sit right down!',
        ],
        actionCue: 'Tap each color button below so Ms. Clover calls out the movement!',
      },
    ],
  },
  {
    id: 'the-cookie-jar',
    cardNumber: 57,
    pageNumber: 58,
    title: 'The Cookie Jar',
    category: 'movement-games',
    motif: 'cookie',
    interactiveMode: 'cookie-jar',
    optionalNote: 'Make a fake cookie out of paper & laminate or craft foam & puffy paints to pass while saying the rhyme.',
    stanzas: [
      {
        lines: [
          'Group: {CHILD_NAME} stole the cookie from the cookie jar',
          'Child: Who ME?',
          'Group: Yes YOU!',
          "Child: Couldn't be.",
          'Group: Then WHO?',
          'Child: Kristi!',
          'Group: Kristi stole the cookie from the cookie jar',
          'Child: Who ME?...',
        ],
        actionCue: 'Tap the cookie below to pass it around the circle with {CHILD_NAME} and friends!',
      },
    ],
  },
];
