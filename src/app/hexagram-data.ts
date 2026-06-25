// Simple hexagram lookup: binary string -> hexagram info
export interface Hexagram {
  number: number;
  name: string;
}

export const HEXAGRAMS: Record<string, Hexagram> = {
  "111111": { number: 1, name: "Dynamic" },
  "000000": { number: 2, name: "Magnetic" },
  "100010": { number: 3, name: "Initiation" },
  "010001": { number: 4, name: "Folly" },
  "111010": { number: 5, name: "Patience" },
  "010111": { number: 6, name: "Deliberation" },
  "010000": { number: 7, name: "Order" },
  "000010": { number: 8, name: "Coordination" },
  "111011": { number: 9, name: "Maintenance" },
  "110111": { number: 10, name: "The Trip" },
  "111000": { number: 11, name: "Synthesis" },
  "000111": { number: 12, name: "Dissociation" },
  "101111": { number: 13, name: "Association" },
  "111101": { number: 14, name: "Prosperity" },
  "001000": { number: 15, name: "The Scales" },
  "000100": { number: 16, name: "Excitement" },
  "100110": { number: 17, name: "Synchronization" },
  "011001": { number: 18, name: "Restoration" },
  "110000": { number: 19, name: "Promotion" },
  "000011": { number: 20, name: "Contemplation" },
  "100101": { number: 21, name: "Discrimination" },
  "101001": { number: 22, name: "Persona" },
  "000001": { number: 23, name: "Disintegration" },
  "100000": { number: 24, name: "Integration" },
  "100111": { number: 25, name: "Authenticity" },
  "111001": { number: 26, name: "Mastery" },
  "100001": { number: 27, name: "Ingestion" },
  "011110": { number: 28, name: "Overinflation" },
  "010010": { number: 29, name: "The Unconscious" },
  "101101": { number: 30, name: "Consciousness" },
  "001110": { number: 31, name: "Influence" },
  "011100": { number: 32, name: "Resilience" },
  "001111": { number: 33, name: "Regression" },
  "111100": { number: 34, name: "Archetypes" },
  "000101": { number: 35, name: "Revelation" },
  "101000": { number: 36, name: "Subconscious" },
  "101011": { number: 37, name: "The System" },
  "110101": { number: 38, name: "Tension" },
  "001010": { number: 39, name: "Blockages" },
  "010100": { number: 40, name: "Discharge" },
  "110001": { number: 41, name: "Compensation" },
  "100011": { number: 42, name: "Amplification" },
  "111110": { number: 43, name: "Solution" },
  "011111": { number: 44, name: "Temptation" },
  "000110": { number: 45, name: "Coagulation" },
  "011000": { number: 46, name: "Ascension" },
  "010110": { number: 47, name: "Descension" },
  "011010": { number: 48, name: "The Source" },
  "101110": { number: 49, name: "Transformation" },
  "011101": { number: 50, name: "Psyche" },
  "100100": { number: 51, name: "The Zap" },
  "001001": { number: 52, name: "Meditation" },
  "001011": { number: 53, name: "Evolution" },
  "110100": { number: 54, name: "Expectations" },
  "101100": { number: 55, name: "Awakening" },
  "001101": { number: 56, name: "The Nomad" },
  "011011": { number: 57, name: "Conception" },
  "110110": { number: 58, name: "Contentment" },
  "010011": { number: 59, name: "Reconfiguratio" },
  "110010": { number: 60, name: "Regulations" },
  "110011": { number: 61, name: "The Truth" },
  "001100": { number: 62, name: "Complexity" },
  "101010": { number: 63, name: "Waning" },
  "010101": { number: 64, name: "Waxing" },
};

// Detailed hexagram data with judgments and line interpretations
export interface HexagramData {
  number: number;
  name: string;
  symbol: string;
  binary: string;
  judgment: string;
  lines: {
    1: string;
    2: string;
    3: string;
    4: string;
    5: string;
    6: string;
  };
  advice?: string; // Advice for the hexagram judgment
  lineAdvice?: { // Advice for each changing line
    1?: string;
    2?: string;
    3?: string;
    4?: string;
    5?: string;
    6?: string;
  };
  unchangingAdvice?: string; // Advice when there are no changing lines
}

export const HEXAGRAM_DATA: Record<number, HexagramData> = {
  1: {
    number: 1,
    name: 'Dynamic',
    symbol: '䷀',
    binary: '111111',
    judgment: 'Pure creative energy brings success through persistent action and strong determination.',
    lines: {
      1: 'The hidden dragon waits; this is not the time to act.',
      2: 'The dragon appears in the field; seek guidance from those with wisdom.',
      3: 'Work diligently all day and remain cautious at night to avoid mistakes.',
      4: 'The dragon leaps toward the sky; take bold action now.',
      5: 'The dragon flies in the heavens; great success is at hand.',
      6: 'The dragon flies too high and will soon fall; know when to stop.'
    }
  },
  2: {
    number: 2,
    name: 'Magnetic',
    symbol: '䷁',
    binary: '000000',
    judgment: 'Receptive devotion and gentle persistence lead to supreme success.',
    lines: {
      1: 'Frost underfoot signals that ice will soon arrive; prepare early.',
      2: 'Walk straight and square; all will unfold naturally without force.',
      3: 'Keep your talents hidden and serve quietly without seeking recognition.',
      4: 'A closed sack reveals nothing; maintain discretion and avoid extremes.',
      5: 'The yellow garment brings good fortune through modest beauty.',
      6: 'Dragons battle in the wilderness; conflicts arise from excessive yielding.'
    }
  },
  3: {
    number: 3,
    name: 'Difficulty',
    symbol: '䷂',
    binary: '100010',
    judgment: 'Initial chaos gives way to order if you persevere and seek help.',
    lines: {
      1: 'Hesitation and doubt make progress difficult; wait for clarity.',
      2: 'Obstacles appear everywhere; accept assistance and move slowly.',
      3: 'Wandering without a guide leads you astray; find direction first.',
      4: 'The way forward requires help; do not be too proud to ask.',
      5: 'Small efforts meet resistance; save your strength for larger goals.',
      6: 'Tears of frustration come; release them and begin again.'
    }
  },
  4: {
    number: 4,
    name: 'Ignorance',
    symbol: '䷃',
    binary: '010001',
    judgment: 'The inexperienced must seek teaching; the teacher does not chase the student.',
    lines: {
      1: 'Discipline and structure help the foolish find their way.',
      2: 'Be patient with those who do not yet understand.',
      3: 'Do not be charmed by outer beauty; seek inner substance.',
      4: 'Fantasy and delusion lead nowhere; face reality.',
      5: 'Innocent sincerity brings good fortune through honest learning.',
      6: 'Striking the ignorant may punish but does not teach.'
    }
  },
  5: {
    number: 5,
    name: 'Waiting',
    symbol: '䷄',
    binary: '111010',
    judgment: 'Patient waiting with inner confidence brings nourishment and success.',
    lines: {
      1: 'Wait in the meadow; danger is still distant.',
      2: 'Idle talk arises while waiting; remain calm despite gossip.',
      3: 'You have ventured into danger; retreat and wait carefully.',
      4: 'Blood may be spilled; accept this and wait in the pit.',
      5: 'Wait with food and drink; nourish yourself during the delay.',
      6: 'Fall into the pit unexpectedly; greet uninvited guests with respect.'
    }
  },
  6: {
    number: 6,
    name: 'Conflict',
    symbol: '䷅',
    binary: '010111',
    judgment: 'Sincere intentions blocked by conflict require compromise, not escalation.',
    lines: {
      1: 'Do not prolong the dispute; let it go quickly.',
      2: 'You cannot win this fight; retreat to safety.',
      3: 'Live on your existing resources and do not seek more.',
      4: 'Abandon the conflict and accept the peace of submission.',
      5: 'Bring the dispute to a judge; resolution will favor you.',
      6: 'Even if you win, the victory will not last.'
    }
  },
  7: {
    number: 7,
    name: 'Army',
    symbol: '䷆',
    binary: '010000',
    judgment: 'Disciplined leadership and collective effort bring order from chaos.',
    lines: {
      1: 'The army marches with discipline; disorder brings misfortune.',
      2: 'The leader stands among the troops; recognition and reward follow.',
      3: 'The army carries corpses; defeat comes from poor strategy.',
      4: 'The army retreats to regroup; no mistake in this.',
      5: 'Hunt the game that damages the fields; punishment must be just.',
      6: 'The great leader issues commands; lesser men should not rule.'
    }
  },
  8: {
    number: 8,
    name: 'Unity',
    symbol: '䷇',
    binary: '000010',
    judgment: 'Holding together brings good fortune; find your place within the group.',
    lines: {
      1: 'Be sincere and honest; the vessel will overflow with good fortune.',
      2: 'Hold to union from within; inner truth creates lasting bonds.',
      3: 'You unite with the wrong people; misfortune follows.',
      4: 'Form alliances openly and honestly; this brings success.',
      5: 'The king hunts on three sides only, letting game escape; those who want to stay will stay.',
      6: 'Without a leader to follow, misfortune arrives.'
    }
  },
  9: {
    number: 9,
    name: 'Maintaining',
    symbol: '䷈',
    binary: '111011',
    judgment: 'Small restraining forces accumulate until change becomes possible.',
    lines: {
      1: 'Return to the proper path; good fortune comes from this.',
      2: 'You are drawn back by another; no mistake in allowing this.',
      3: 'The cart loses its wheel; husband and wife turn against each other.',
      4: 'Trust and sincerity remove danger; fear dissolves.',
      5: 'Sincere connection with others brings shared wealth.',
      6: 'Rain comes and rest follows; recognize your limits and stop.'
    }
  },
  10: {
    number: 10,
    name: 'Treading',
    symbol: '䷉',
    binary: '110111',
    judgment: 'Treading on dangerous ground with care and respect leads to success.',
    lines: {
      1: 'Walk in your simple way; no mistake comes from this.',
      2: 'The path is smooth and easy; the hidden one faces no danger.',
      3: 'A one-eyed person still sees; a lame person still walks; tread on the tiger and get bitten.',
      4: 'Tread on the tiger\'s tail with caution; ultimate good fortune arrives.',
      5: 'Walk resolutely forward; danger exists but determination prevails.',
      6: 'Look back at your steps and examine the signs; supreme good fortune follows.'
    }
  },
  11: {
    number: 11,
    name: 'Peace',
    symbol: '䷊',
    binary: '111000',
    judgment: 'Heaven and earth unite; harmony and prosperity reign.',
    lines: {
      1: 'Pull up weeds with their roots; good fortune in communal effort.',
      2: 'Bear with the uncultured; cross the river without a boat; include everyone.',
      3: 'All plains eventually slope; every departure leads to return; persevere.',
      4: 'Neighbors gather without boasting of wealth; sincerity prevails.',
      5: 'The sovereign gives his daughter in marriage; blessings and good fortune.',
      6: 'The wall falls back into the moat; do not use the army now; accept the change.'
    }
  },
  12: {
    number: 12,
    name: 'Standstill',
    symbol: '䷋',
    binary: '000111',
    judgment: 'Stagnation and blockage; retreat inward and wait for change.',
    lines: {
      1: 'Pull up weeds with their roots; persistence brings good fortune.',
      2: 'The small person thrives while the great one suffers; accept this time.',
      3: 'They bear shame; the tide is turning.',
      4: 'Those who act on higher will face no blame; blessings come.',
      5: 'Standstill ends; good fortune for the great; ask what might fall.',
      6: 'Standstill crumbles; first obstruction, then joy.'
    }
  },
  13: {
    number: 13,
    name: 'Fellowship',
    symbol: '䷌',
    binary: '101111',
    judgment: 'Fellowship with others in open spaces brings success and clarity.',
    lines: {
      1: 'Fellowship at the gate; no blame in gathering openly.',
      2: 'Fellowship within the clan excludes others; this brings regret.',
      3: 'Hide weapons in the thicket and climb the high hill; unable to rise for years.',
      4: 'Climb up on the wall but cannot attack; good fortune in restraint.',
      5: 'Fellowship brings tears and lament, then laughter; great forces unite.',
      6: 'Fellowship in the meadow; no regrets in this openness.'
    }
  },
  14: {
    number: 14,
    name: 'Wealth',
    symbol: '䷍',
    binary: '111101',
    judgment: 'Great possession brings responsibility; share your abundance wisely.',
    lines: {
      1: 'No relationship with harm; no mistake in this; remain mindful of difficulty.',
      2: 'A large wagon for loading; have somewhere to go without blame.',
      3: 'A prince offers to the Son of Heaven; small people cannot do this.',
      4: 'Distinguish yourself from others; no blame in this.',
      5: 'Sincerity that is mutual brings dignity; good fortune.',
      6: 'Blessed by heaven; good fortune in all things.'
    }
  },
  15: {
    number: 15,
    name: 'Modesty',
    symbol: '䷎',
    binary: '001000',
    judgment: 'Modesty and humility bring success; the great are made low, the low are lifted.',
    lines: {
      1: 'The modest one crosses the great water; good fortune.',
      2: 'Modesty that is expressed openly; perseverance brings good fortune.',
      3: 'The modest one who labors brings success; good fortune follows.',
      4: 'All things further modest movement; no mistake.',
      5: 'Do not use wealth to oppress neighbors; righteous action benefits all.',
      6: 'Modesty expressed outwardly; set armies marching to discipline your own lands.'
    }
  },
  16: {
    number: 16,
    name: 'Enthusiasm',
    symbol: '䷏',
    binary: '000100',
    judgment: 'Enthusiasm and inspiration mobilize others; share your vision.',
    lines: {
      1: 'Boasting of enthusiasm brings misfortune.',
      2: 'Firm as a rock; see what is coming before the day ends; perseverance brings good fortune.',
      3: 'Looking upward with enthusiasm brings regret; delay brings remorse.',
      4: 'The source of enthusiasm; great success and no doubt; friends gather.',
      5: 'Persistently ill but does not die; this condition continues.',
      6: 'Deluded enthusiasm; if you change after completion, no blame.'
    }
  },
  17: {
    number: 17,
    name: 'Following',
    symbol: '䷐',
    binary: '100110',
    judgment: 'Following the right path brings success; rest in the evening.',
    lines: {
      1: 'Standards are changing; perseverance brings good fortune; go outside and achieve.',
      2: 'Follow the small boy and lose the strong man; make your choice.',
      3: 'Follow the strong man and lose the small boy; through following, find what you seek.',
      4: 'Following brings success but persistence in this path brings misfortune; be sincere and clear to avoid blame.',
      5: 'Sincerity toward the good brings good fortune.',
      6: 'Bound and restrained, then followed; the king makes offerings on the western mountain.'
    }
  },
  18: {
    number: 18,
    name: 'Repairing',
    symbol: '䷑',
    binary: '011001',
    judgment: 'Work on what has been spoiled; decay can be reversed with effort.',
    lines: {
      1: 'Correcting the father\'s decay; if the son is capable, no blame; danger but good fortune.',
      2: 'Correcting the mother\'s decay; cannot be too rigid.',
      3: 'Correcting the father\'s decay; small regrets but no great blame.',
      4: 'Tolerating the father\'s decay; going forward brings humiliation.',
      5: 'Correcting the father\'s decay; praise follows.',
      6: 'Not serving kings or lords; maintain your own high ideals.'
    }
  },
  19: {
    number: 19,
    name: 'Approach',
    symbol: '䷒',
    binary: '110000',
    judgment: 'Approach with care and respect; success comes through proper timing.',
    lines: {
      1: 'Approaching together; perseverance brings good fortune.',
      2: 'Approaching together; good fortune and all things further.',
      3: 'Comfortable approach brings no advantage; if you worry, no blame.',
      4: 'Complete approach; no blame.',
      5: 'Wise approach; this is fitting for a great leader.',
      6: 'Generous approach brings good fortune; no blame.'
    }
  },
  20: {
    number: 20,
    name: 'Contemplation',
    symbol: '䷓',
    binary: '000011',
    judgment: 'Observe carefully before acting; understanding comes through watching.',
    lines: {
      1: 'Childlike contemplation; for small people, no blame; for great people, humiliation.',
      2: 'Contemplation through a crack in the door; persistence benefits women.',
      3: 'Contemplate your own life and advance or withdraw accordingly.',
      4: 'Contemplate the light of the kingdom; benefit by serving as a guest of the king.',
      5: 'Contemplate your own life; the great person is without blame.',
      6: 'Contemplate their lives; the great person is without blame.'
    }
  },
  21: {
    number: 21,
    name: 'Discernment',
    symbol: '䷔',
    binary: '100101',
    judgment: 'Bite through obstacles decisively; judgment and clarity remove barriers.',
    lines: {
      1: 'Feet locked in stocks; toes disappear; no blame.',
      2: 'Bite through tender meat and the nose disappears; no blame.',
      3: 'Bite old dried meat and strike poison; slight humiliation but no blame.',
      4: 'Bite dried bony meat; receive metal arrows; perseverance through difficulty brings good fortune.',
      5: 'Bite dried lean meat; receive yellow gold; awareness of danger brings no blame.',
      6: 'The neck locked in wooden stocks; ears disappear; misfortune.'
    }
  },
  22: {
    number: 22,
    name: 'Grace',
    symbol: '䷕',
    binary: '101001',
    judgment: 'Beauty and elegance enhance but cannot replace substance.',
    lines: {
      1: 'Grace the toes; leave the carriage and walk.',
      2: 'Grace the beard; grow with what stands above.',
      3: 'Graced and moist; constant persistence brings good fortune.',
      4: 'Grace or simplicity; a white horse comes as if flying; not a robber but a wooer.',
      5: 'Grace in hills and gardens; meager cloth for a gift; humiliation but ultimate good fortune.',
      6: 'Simple grace; no blame in pure simplicity.'
    }
  },
  23: {
    number: 23,
    name: 'Splitting',
    symbol: '䷖',
    binary: '000001',
    judgment: 'Decay and collapse; do not act, withdraw and wait.',
    lines: {
      1: 'The leg of the bed splits; those who persist are destroyed; misfortune.',
      2: 'The frame of the bed splits; those who persist are destroyed; misfortune.',
      3: 'Split from them; no blame.',
      4: 'The skin of the bed splits; misfortune.',
      5: 'A string of fish; favor comes through palace women; all things further.',
      6: 'A large fruit is not eaten; the great person receives a carriage; the small person splits their house.'
    }
  },
  24: {
    number: 24,
    name: 'Return',
    symbol: '䷗',
    binary: '100000',
    judgment: 'Turning point arrives; new growth begins, success through gentle return.',
    lines: {
      1: 'Return from a short distance; no regret; great good fortune.',
      2: 'Quiet return; good fortune.',
      3: 'Repeated returns; danger but no blame.',
      4: 'Walking in the middle, return alone.',
      5: 'Noble-hearted return; no regrets.',
      6: 'Confused return; misfortune and disaster; armies march and suffer great defeat; misfortune for the ruler.'
    }
  },
  25: {
    number: 25,
    name: 'Innocence',
    symbol: '䷘',
    binary: '100111',
    judgment: 'Spontaneous action from pure motives brings unexpected success.',
    lines: {
      1: 'Innocent going brings good fortune.',
      2: 'Not thinking of harvest while plowing; not thinking of use while clearing; something furthers.',
      3: 'Undeserved misfortune; the cow tied up by a passerby becomes the villager\'s loss.',
      4: 'If you can remain firm, no blame.',
      5: 'Illness without fault; medicine is not needed; there will be joy.',
      6: 'Innocent action brings misfortune; nothing furthers.'
    }
  },
  26: {
    number: 26,
    name: 'Taming',
    symbol: '䷙',
    binary: '111001',
    judgment: 'Great restraint accumulates power; nourish yourself before acting.',
    lines: {
      1: 'Danger exists; best to stop.',
      2: 'The carriage loses its axle supports; stop where you are.',
      3: 'A good horse follows; awareness of difficulty and persistence further; practice defense and driving daily; something furthers.',
      4: 'The headboard of a young bull; great good fortune.',
      5: 'The tusk of a castrated boar; good fortune.',
      6: 'Attain the way of heaven; success.'
    }
  },
  27: {
    number: 27,
    name: 'Nourishment',
    symbol: '䷚',
    binary: '100001',
    judgment: 'Provide proper nourishment to yourself and others; watch what you consume.',
    lines: {
      1: 'You let your magic tortoise go and look at me with hanging jaws; misfortune.',
      2: 'Seeking nourishment from the hill; departing from the path to seek it from the hilltop brings misfortune.',
      3: 'Turning away from nourishment; persistence brings misfortune; do not act this way for ten years.',
      4: 'Seeking nourishment from the hilltop; the tiger gazes with fierce desire; no blame.',
      5: 'Departing from the path; remain persistent and good fortune; cannot cross the great water.',
      6: 'The source of nourishment; awareness of danger brings good fortune; crossing the great water furthers.'
    }
  },
  28: {
    number: 28,
    name: 'Excess',
    symbol: '䷛',
    binary: '011110',
    judgment: 'Great pressure and excess require extraordinary measures.',
    lines: {
      1: 'Use white reeds for the mat; no blame.',
      2: 'A dry poplar sprouts shoots; an old man takes a young wife; all things further.',
      3: 'The ridgepole sags; misfortune.',
      4: 'The ridgepole is braced; good fortune; if there are ulterior motives, humiliation.',
      5: 'A withered poplar puts forth flowers; an old woman takes a young husband; no blame, no praise.',
      6: 'Must ford the stream and it goes over your head; misfortune but no blame.'
    }
  },
  29: {
    number: 29,
    name: 'Abysmal',
    symbol: '䷜',
    binary: '010010',
    judgment: 'Danger surrounds you; have confidence and maintain your inner truth.',
    lines: {
      1: 'Repeating the abyss; falling into a pit within a pit; misfortune.',
      2: 'The abyss is dangerous; seek only small gains.',
      3: 'Coming and going; abyss upon abyss; in danger and steep; falling into a pit; do not act.',
      4: 'A jug of wine and a bowl of rice with bamboo vessels; offering through the window; no blame in the end.',
      5: 'The abyss is not filled to overflowing; only filled to the rim; no blame.',
      6: 'Bound with cords and ropes; locked behind thorn-hedged prison walls; for years, unable to attain; misfortune.'
    }
  },
  30: {
    number: 30,
    name: 'Brightness',
    symbol: '䷝',
    binary: '101101',
    judgment: 'Clinging to what is right brings clarity; be like fire that clings to its fuel.',
    lines: {
      1: 'Footprints crisscross; if you are reverent, no blame.',
      2: 'Yellow light; supreme good fortune.',
      3: 'Light of the setting sun; if you do not sing, you will sigh loudly; misfortune.',
      4: 'Its coming is sudden; it blazes, dies, and is thrown away.',
      5: 'Tears flowing and sighing; good fortune.',
      6: 'The king uses them to march forth and chastise; best to kill the leaders; take captives; no blame.'
    }
  },
  31: {
    number: 31,
    name: 'Influence',
    symbol: '䷞',
    binary: '001110',
    judgment: 'Mutual attraction and influence; success comes through receptivity.',
    lines: {
      1: 'Influence shows in the big toe; the impulse to move.',
      2: 'Influence shows in the calves; misfortune; staying brings good fortune.',
      3: 'Influence shows in the thighs; hold to the following; going forward brings humiliation.',
      4: 'Persistence brings good fortune and regrets vanish; restless thoughts bring small gains.',
      5: 'Influence shows in the neck; no regrets.',
      6: 'Influence shows in jaws, cheeks, and tongue; mere talk lacks substance.'
    }
  },
  32: {
    number: 32,
    name: 'Duration',
    symbol: '䷟',
    binary: '011100',
    judgment: 'Enduring constancy brings success; remain steady through all changes.',
    lines: {
      1: 'Seeking duration too quickly; persistence brings misfortune; nothing furthers.',
      2: 'Regrets vanish; you have inner strength.',
      3: 'Not giving duration to your character; continuing meets disgrace; persistent humiliation.',
      4: 'No game in the field; hunting where nothing lives.',
      5: 'Giving duration to your character through persistence; good fortune for women, misfortune for men.',
      6: 'Restlessness as a constant state; misfortune.'
    }
  },
  33: {
    number: 33,
    name: 'Retreat',
    symbol: '䷠',
    binary: '001111',
    judgment: 'Strategic withdrawal preserves strength; retreat is not defeat.',
    lines: {
      1: 'At the tail in retreat; danger; do not act on anything.',
      2: 'Holding with yellow oxhide; no one can tear it loose.',
      3: 'Halted retreat is exhausting and dangerous; keeping servants brings good fortune.',
      4: 'Voluntary retreat brings good fortune to the great person; small people cannot do this.',
      5: 'Friendly retreat; persistence brings good fortune.',
      6: 'Cheerful retreat; all things further.'
    }
  },
  34: {
    number: 34,
    name: 'Powers',
    symbol: '䷡',
    binary: '111100',
    judgment: 'Great power must be used with restraint and righteousness.',
    lines: {
      1: 'Power in the toes; continuing brings misfortune; this is certain.',
      2: 'Persistence brings good fortune; trust in your strength.',
      3: 'The small person uses power; the great person does not; persistence brings danger; a ram butts a hedge and tangles its horns.',
      4: 'Persistence brings good fortune and regrets vanish; the hedge opens, no entanglement; power in the axle of a great wagon.',
      5: 'Lose the goat with ease; no regrets.',
      6: 'A ram butts a hedge; cannot retreat, cannot advance; nothing furthers; with difficulty comes good fortune.'
    }
  },
  35: {
    number: 35,
    name: 'Progress',
    symbol: '䷢',
    binary: '000101',
    judgment: 'Advancing like the sun rising brings clarity and growth.',
    lines: {
      1: 'Progressing but turned back; persistence brings good fortune; without trust, be broad and tranquil; no mistake.',
      2: 'Progressing but in sorrow; persistence brings good fortune; receiving great blessings from your ancestral mother.',
      3: 'All are in accord; regrets vanish.',
      4: 'Progress like a hamster; persistence brings danger.',
      5: 'Regrets vanish; take or lose, do not worry; going brings good fortune; all things further.',
      6: 'Progress with horns; use only to discipline your own lands; awareness of danger brings good fortune, no blame; persistence brings humiliation.'
    }
  },
  36: {
    number: 36,
    name: 'Darkening',
    symbol: '䷣',
    binary: '101000',
    judgment: 'The light is wounded; hide your brightness during dark times.',
    lines: {
      1: 'Darkening of the light in flight; lowering wings; the great person is gone for three days without eating; has somewhere to go; the host has words.',
      2: 'Darkening of the light injures the left thigh; give aid with the strength of a horse; good fortune.',
      3: 'Darkening of the light during hunt in the south; their great leader is captured; do not expect persistence.',
      4: 'Penetrate the left side of the belly; reach the heart of the darkening of the light; leave the gate and courtyard.',
      5: 'The darkening of the light as with Prince Chi; persistence furthers.',
      6: 'Not bright but dark; first climbed to heaven, then plunged into the earth.'
    }
  },
  37: {
    number: 37,
    name: 'Family',
    symbol: '䷤',
    binary: '101011',
    judgment: 'The family thrives when each member fulfills their proper role.',
    lines: {
      1: 'Firm seclusion within the family; regrets vanish.',
      2: 'She should not follow her whims; she must serve the nourishment within; persistence brings good fortune.',
      3: 'When tempers flare in the family, repenting brings good fortune; when women and children jest, humiliation.',
      4: 'She is the treasure of the house; great good fortune.',
      5: 'As a king, he approaches his family; have no fear; good fortune.',
      6: 'His work commands respect; in the end, good fortune.'
    }
  },
  38: {
    number: 38,
    name: 'Opposition',
    symbol: '䷥',
    binary: '110101',
    judgment: 'Division and opposition in small matters; seek common ground.',
    lines: {
      1: 'Regrets vanish; lose your horse, do not run after it, it returns; seeing bad people protects from mistakes.',
      2: 'Meet the master in a narrow street; no blame.',
      3: 'See the wagon pulled back, the oxen halted, the person\'s hair and nose cut off; no beginning but an end.',
      4: 'Isolated through opposition; meet a like-minded person; associate in good faith; danger but no blame.',
      5: 'Regrets vanish; the companion bites through the wrappings; going, how could there be blame?',
      6: 'Isolated through opposition, see your companion as a pig covered with mud, a wagon full of devils; first draw the bow against them, then lay it down; not robbers but wooers; going meets rain and good fortune.'
    }
  },
  39: {
    number: 39,
    name: 'Obstruction',
    symbol: '䷦',
    binary: '001010',
    judgment: 'Obstacles ahead; turn inward and seek help from those who can assist.',
    lines: {
      1: 'Going leads to obstruction; coming brings praise.',
      2: 'The king\'s servant meets obstruction upon obstruction; not his fault.',
      3: 'Going leads to obstruction; return instead.',
      4: 'Going leads to obstruction; coming leads to union.',
      5: 'In the midst of great obstructions; friends arrive.',
      6: 'Going leads to obstruction; coming leads to great fortune; meeting with the great person furthers.'
    }
  },
  40: {
    number: 40,
    name: 'Deliverance',
    symbol: '䷧',
    binary: '010100',
    judgment: 'Liberation arrives; forgive past mistakes and move forward quickly.',
    lines: {
      1: 'Without blame; rest and recover.',
      2: 'Kill three foxes in the field and receive a yellow arrow; persistence brings good fortune.',
      3: 'Carrying burden on your back while riding in a carriage invites robbers; persistence brings humiliation.',
      4: 'Deliver yourself from your great toe; then the companion comes and you can trust them.',
      5: 'If the great person can deliver themselves, good fortune; demonstrating to small people brings trust.',
      6: 'The prince shoots a hawk on a high wall and catches it; all things further.'
    }
  },
  41: {
    number: 41,
    name: 'Decrease',
    symbol: '䷨',
    binary: '110001',
    judgment: 'Decrease below to increase above; simplicity brings sincerity.',
    lines: {
      1: 'Finish your work quickly and go; no blame; consider how much to decrease.',
      2: 'Persistence furthers; undertaking brings misfortune; without decreasing, increase it.',
      3: 'When three people journey, they decrease by one; when one person journeys, they find a companion.',
      4: 'Decrease your faults and it causes others to rejoice; no blame.',
      5: 'Someone increases you by ten pairs of tortoise shells; no one can oppose this; supreme good fortune.',
      6: 'Without decrease but increase; no blame; persistence brings good fortune; something furthers; gain servants but no longer have a home.'
    }
  },
  42: {
    number: 42,
    name: 'Increase',
    symbol: '䷩',
    binary: '100011',
    judgment: 'Increase and growth through movement; undertake great projects.',
    lines: {
      1: 'It furthers to accomplish great works; supreme good fortune, no blame.',
      2: 'Someone increases you by ten pairs of tortoise shells; no one can oppose this; constant persistence brings good fortune; the king presents to the divine, good fortune.',
      3: 'Increase through unfortunate events; no blame if you are sincere and walk in the middle, informing the prince with a seal.',
      4: 'Walking in the middle, inform the prince and be followed; benefit to move the capital.',
      5: 'If in truth you have a kind heart, do not question; supreme good fortune; in truth, kindness is your virtue.',
      6: 'No one increases them; someone strikes them; not keeping their heart constant; misfortune.'
    }
  },
  43: {
    number: 43,
    name: 'Breakthrough',
    symbol: '䷪',
    binary: '111110',
    judgment: 'Resolute decision breaks through stagnation; proclaim the truth clearly.',
    lines: {
      1: 'Mighty in forward-striding toes; going without mastering brings blame.',
      2: 'A cry of alarm; arms at night; have no fear.',
      3: 'Mighty in the cheekbones brings misfortune; the great person resolves to break through alone; walks in rain, is soaked, people murmur; no blame.',
      4: 'No skin on the thighs; walking comes with difficulty; being led like a sheep, regret vanishes; hearing words not believed.',
      5: 'Weeds are tough; walking in the middle; no blame.',
      6: 'No cry; in the end, misfortune arrives.'
    }
  },
  44: {
    number: 44,
    name: 'Temptation',
    symbol: '䷫',
    binary: '011111',
    judgment: 'Unexpected encounters arise; do not marry or make lasting commitments.',
    lines: {
      1: 'Brake with a metal drag; persistence brings good fortune; something to go toward brings misfortune; a lean pig struggles.',
      2: 'Fish in the bag; no blame; does not further guests.',
      3: 'No skin on the thighs; walking comes with difficulty; awareness of danger brings no great mistake.',
      4: 'No fish in the bag; rising brings misfortune.',
      5: 'A melon covered with willow leaves; hidden lines; something drops from heaven.',
      6: 'Coming to meet with horns; humiliation; no blame.'
    }
  },
  45: {
    number: 45,
    name: 'Gathering',
    symbol: '䷬',
    binary: '000110',
    judgment: 'Gathering together for common purpose brings success and unity.',
    lines: {
      1: 'If you are sincere but do not complete it, chaos then gathering; call out and one handful brings laughter; have no fear, going is without blame.',
      2: 'Letting yourself be drawn brings good fortune and no blame; if sincere, even small offerings further.',
      3: 'Gathering amid sighs; nothing furthers; going brings no blame; slight humiliation.',
      4: 'Great good fortune; no blame.',
      5: 'If in gathering position, no blame; not lasting in trust; supreme and lasting persistence; regrets vanish.',
      6: 'Lamenting and sighing, floods of tears; no blame.'
    }
  },
  46: {
    number: 46,
    name: 'Ascending',
    symbol: '䷭',
    binary: '011000',
    judgment: 'Rising upward with effort; seek great people and do not worry.',
    lines: {
      1: 'Ascending with trust; great good fortune.',
      2: 'If sincere, even small offerings further; no blame.',
      3: 'Ascending into an empty city; no obstacles.',
      4: 'The king presents them on Mount Chi; good fortune, no blame.',
      5: 'Persistence brings good fortune; ascending the stairs.',
      6: 'Ascending in darkness; persistence without pause furthers.'
    }
  },
  47: {
    number: 47,
    name: 'Oppression',
    symbol: '䷮',
    binary: '010110',
    judgment: 'Exhaustion and adversity test character; maintain inner truth.',
    lines: {
      1: 'The bottom is oppressed by the wooden seat; entering a dark valley; for years, seeing no one.',
      2: 'Oppressed while at wine and food; the scarlet knee pads approach; benefit in offering sacrifice; going brings misfortune but no blame.',
      3: 'Oppressed by stone; leaning on thorns and thistles; entering the house, not seeing the wife; misfortune.',
      4: 'Coming slowly, oppressed by the metal carriage; humiliation, but the end is reached.',
      5: 'Nose and feet cut off; oppressed by the purple-clad minister; slowly comes joy; benefit in offering sacrifice.',
      6: 'Oppressed by creeping vines; moving brings regrets; if regrets lead to action, going brings good fortune.'
    }
  },
  48: {
    number: 48,
    name: 'The Well',
    symbol: '䷯',
    binary: '011010',
    judgment: 'The well nourishes all without changing; improvement of the self.',
    lines: {
      1: 'A muddy well is not drunk from; an old well has no game.',
      2: 'The wellhole shoots fish; the jug is broken and leaks.',
      3: 'The well is cleaned but not drunk from; this is the sorrow of my heart; it could be drawn from; if the king were clear, together receive blessings.',
      4: 'The well is being lined; no blame.',
      5: 'In the well is a clear cold spring from which one drinks.',
      6: 'The well is drawn from without hindrance; have trust; supreme good fortune.'
    }
  },
  49: {
    number: 49,
    name: 'Revolution',
    symbol: '䷰',
    binary: '101110',
    judgment: 'Great transformation arrives; old order gives way to the new.',
    lines: {
      1: 'Wrapped in the hide of a yellow cow; stay firm and secure.',
      2: 'On your own day, you may revolt; going brings good fortune, no blame.',
      3: 'Going brings misfortune; persistence brings danger; when talk of revolution has gone around three times, there is trust.',
      4: 'Regrets vanish; there is trust; changing the mandate brings good fortune.',
      5: 'The great person changes like a tiger; even before asking, there is trust.',
      6: 'The small person changes their face; the great person changes like a panther; going brings misfortune; remaining brings good fortune.'
    }
  },
  50: {
    number: 50,
    name: 'Cauldron',
    symbol: '䷱',
    binary: '011101',
    judgment: 'The sacred vessel holds nourishment; great fortune through proper offerings.',
    lines: {
      1: 'The cauldron with upturned legs; furthers removal of what is stagnant; takes a concubine for the son she brings; no blame.',
      2: 'The cauldron is filled; my companion has sickness and cannot approach me; good fortune.',
      3: 'The ears of the cauldron are altered; its movement is blocked; the fat pheasant is not eaten; sudden rain brings regrets but good fortune in the end.',
      4: 'The cauldron has broken legs; spilling the prince\'s meal and soiling his person; misfortune.',
      5: 'The cauldron has yellow handles and golden rings; persistence furthers.',
      6: 'The cauldron has jade rings; great good fortune; all things further.'
    }
  },
  51: {
    number: 51,
    name: 'Shock',
    symbol: '䷲',
    binary: '100100',
    judgment: 'Thunder brings shock and fear; remain calm and aware.',
    lines: {
      1: 'Shock comes bringing fear and trembling; afterward, laughter and cheer; good fortune.',
      2: 'Shock comes bringing danger; lose your treasures and climb nine hills; do not pursue, you will recover in seven days.',
      3: 'Shock leaves one distraught; if shock moves you to action, you remain free of misfortune.',
      4: 'Shock becomes bogged down; stuck in mud.',
      5: 'Shock goes and comes with danger; nothing is lost, only tasks to complete.',
      6: 'Shock brings ruin and terrified gazing around; going brings misfortune; if shock does not reach you but reaches your neighbor, no blame; marriage brings gossip.'
    }
  },
  52: {
    number: 52,
    name: 'Stillness',
    symbol: '䷳',
    binary: '001001',
    judgment: 'Keeping still brings clarity; meditate like a mountain.',
    lines: {
      1: 'Keeping the toes still; no blame; continued persistence furthers.',
      2: 'Keeping the calves still; cannot rescue the one they follow; their heart is not glad.',
      3: 'Keeping the hips still; stiffening the spine; danger chokes the heart.',
      4: 'Keeping the trunk still; no blame.',
      5: 'Keeping the jaws still; words have order; regrets vanish.',
      6: 'Devoted keeping still; good fortune.'
    }
  },
  53: {
    number: 53,
    name: 'Development',
    symbol: '䷴',
    binary: '001011',
    judgment: 'Gradual progress like a tree growing brings lasting success.',
    lines: {
      1: 'The wild goose gradually approaches the shore; the young son is in danger; there are words but no blame.',
      2: 'The wild goose gradually approaches the cliff; eating and drinking in peace; good fortune.',
      3: 'The wild goose gradually approaches the plateau; the man goes forth and does not return; the woman carries but does not give birth; misfortune; benefit in defense against robbers.',
      4: 'The wild goose gradually approaches the tree; perhaps finding a flat branch; no blame.',
      5: 'The wild goose gradually approaches the summit; the wife for three years does not conceive; in the end, nothing can overcome it; good fortune.',
      6: 'The wild goose gradually approaches the clouds; its feathers can be used for sacred dance; good fortune.'
    }
  },
  54: {
    number: 54,
    name: 'Secondary',
    symbol: '䷵',
    binary: '110100',
    judgment: 'The marrying maiden must find her proper place; know your position.',
    lines: {
      1: 'The marrying maiden as a concubine; the lame can walk; going brings good fortune.',
      2: 'The one-eyed can still see; the persistence of a solitary person furthers.',
      3: 'The marrying maiden as a slave; marries as a concubine instead.',
      4: 'The marrying maiden delays her time; a late marriage comes at the right time.',
      5: 'The sovereign gives his daughter in marriage; the princess\'s ceremonial garments are not as fine as those of the serving girl; the moon nearly full; good fortune.',
      6: 'The woman holds the basket but there is no fruit; the man stabs the sheep but no blood flows; nothing furthers.'
    }
  },
  55: {
    number: 55,
    name: 'Abundance',
    symbol: '䷶',
    binary: '101100',
    judgment: 'Peak of fullness and prosperity; be like the sun at midday.',
    lines: {
      1: 'Meet your destined ruler; even if for ten days, no blame; going brings honor.',
      2: 'The curtain is of such fullness that the pole star is seen at midday; going brings mistrust and hate; if sincere and devoted, good fortune comes.',
      3: 'Abundance of screening; the small stars are seen at midday; breaks the right arm; no blame.',
      4: 'Abundance of screening; meets the master of equal rank; good fortune.',
      5: 'Lines are coming; blessings and fame approach; good fortune.',
      6: 'The house is abundant but the family is screened off; peers through the gate and sees no one; for years, sees no one; misfortune.'
    }
  },
  56: {
    number: 56,
    name: 'Wanderer',
    symbol: '䷷',
    binary: '001101',
    judgment: 'The traveler finds small success through proper conduct.',
    lines: {
      1: 'The wanderer busies with trivial matters; this brings disaster upon themselves.',
      2: 'The wanderer comes to an inn; carries property; wins the loyalty of a young servant.',
      3: 'The wanderer\'s inn burns down; loses the loyalty of the young servant; persistence brings danger.',
      4: 'The wanderer rests in a shelter; obtains property and an axe; my heart is not glad.',
      5: 'Shoots a pheasant; loses an arrow; in the end, receives praise and office.',
      6: 'The bird\'s nest burns; the wanderer first laughs then cries and laments; loses a cow through carelessness; misfortune.'
    }
  },
  57: {
    number: 57,
    name: 'Gentle',
    symbol: '䷸',
    binary: '011011',
    judgment: 'Gentle penetration like wind brings gradual influence.',
    lines: {
      1: 'Advance and retreat; the persistence of a warrior furthers.',
      2: 'Penetration under the bed; use priests and magicians in confusion; good fortune, no blame.',
      3: 'Repeated penetration; humiliation.',
      4: 'Regrets vanish; captures three kinds of game in the hunt.',
      5: 'Persistence brings good fortune; regrets vanish; all things further; no beginning but an end; before change, three days; after change, three days; good fortune.',
      6: 'Penetration under the bed; loses property and the axe; persistence brings misfortune.'
    }
  },
  58: {
    number: 58,
    name: 'Joyous',
    symbol: '䷹',
    binary: '110110',
    judgment: 'True joy comes from inner serenity; share happiness with others.',
    lines: {
      1: 'Contented joyousness; good fortune.',
      2: 'Sincere joyousness; good fortune; regrets vanish.',
      3: 'Coming joyousness; misfortune.',
      4: 'Joyousness deliberated is not at peace; cutting off sickness brings joy.',
      5: 'Sincerity toward disintegration is dangerous; trust remains.',
      6: 'Seductive joyousness; enticing but misleading.'
    }
  },
  59: {
    number: 59,
    name: 'Dispersion',
    symbol: '䷺',
    binary: '010011',
    judgment: 'Dissolution of barriers; gather together what has been scattered.',
    lines: {
      1: 'Rescue with the strength of a horse; good fortune.',
      2: 'At the dissolution, runs to support; regrets vanish.',
      3: 'Dissolves the self; no regrets.',
      4: 'Dissolves the group; supreme good fortune; through dispersion, there is accumulation; this is not what ordinary people think of.',
      5: 'Dispersing sweat; loud cries; disperse a king\'s residence; no blame.',
      6: 'Disperse blood; departing, keeping at a distance, going out; no blame.'
    }
  },
  60: {
    number: 60,
    name: 'Limitation',
    symbol: '䷻',
    binary: '110010',
    judgment: 'Proper limits create freedom; bitter restrictions harm.',
    lines: {
      1: 'Not going out from the courtyard; no blame.',
      2: 'Not going out from the gate; misfortune.',
      3: 'Showing no limitation; you will have cause to lament; no blame.',
      4: 'Contented limitation; success.',
      5: 'Sweet limitation brings good fortune; going brings honor.',
      6: 'Bitter limitation; persistence brings misfortune; regrets vanish.'
    }
  },
  61: {
    number: 61,
    name: 'Truth',
    symbol: '䷼',
    binary: '110011',
    judgment: 'Inner truth and sincerity influence even pigs and fish.',
    lines: {
      1: 'Being prepared brings good fortune; other intentions bring unrest.',
      2: 'A crane calling in the shade; its young answers; I have a good goblet; I will share it with you.',
      3: 'Finds a companion; now beats the drum, now stops; now sobs, now sings.',
      4: 'The moon nearly full; the horse goes astray; no blame.',
      5: 'Possessing truth that binds together; no blame.',
      6: 'Cockcrow penetrating to heaven; persistence brings misfortune.'
    }
  },
  62: {
    number: 62,
    name: 'Complexity',
    symbol: '䷽',
    binary: '001100',
    judgment: 'Small things succeed; great matters should wait.',
    lines: {
      1: 'The bird flies up; misfortune.',
      2: 'Passing by the grandfather and meeting the grandmother; not reaching the prince but meeting the minister; no blame.',
      3: 'Not passing it but going too far; someone may strike and kill them; misfortune.',
      4: 'No blame; not passing but meeting them; going brings danger; be cautious; do not act; be constantly persevering.',
      5: 'Dense clouds from our western region bring no rain; the prince shoots and hits what is in the cave.',
      6: 'Not meeting but passing it; the flying bird leaves; misfortune; disaster and injury.'
    }
  },
  63: {
    number: 63,
    name: 'Post-cycle',
    symbol: '䷾',
    binary: '101010',
    judgment: 'After completion comes disorder; maintain awareness and order.',
    lines: {
      1: 'Brakes the wheels; gets tail wet; no blame.',
      2: 'The woman loses the curtain of her carriage; do not pursue; in seven days, you will find it.',
      3: 'The ancestor conquers the Devil\'s Country; three years to overcome it; small people should not be employed.',
      4: 'The finest clothes turn to rags; be cautious all day long.',
      5: 'The eastern neighbor slaughters an ox; not as good as the western neighbor\'s small offering that receives real blessings.',
      6: 'Gets the head wet; danger.'
    }
  },
  64: {
    number: 64,
    name: 'Pre-cycle',
    symbol: '䷿',
    binary: '010101',
    judgment: 'Before completion requires caution; the fox crossing the river.',
    lines: {
      1: 'Gets the tail wet; humiliation.',
      2: 'Brakes the wheels; persistence brings good fortune.',
      3: 'Before completion; going brings misfortune; crossing the great water furthers.',
      4: 'Persistence brings good fortune; regrets vanish; shock to discipline the Devil\'s Country; three years brings reward in the great kingdom.',
      5: 'Persistence brings good fortune; no regrets; the light of the great person is true; good fortune.',
      6: 'Trust in drinking wine; no blame; if you wet your head, you lose trust.'
    }
  }
};

// Sync names from HEXAGRAMS lookup so only one list needs maintaining
Object.values(HEXAGRAMS).forEach(({ number, name }) => {
  if (HEXAGRAM_DATA[number]) HEXAGRAM_DATA[number].name = name;
});

// ============================================================================
// ADVICE SECTION - Add your custom advice for each hexagram below
// ============================================================================
// Copy and paste this template for each hexagram you want to add advice to.
// You can add them one at a time as you write your interpretations.
//
// HEXAGRAM_DATA[1].advice = 'Main hexagram advice here';
// HEXAGRAM_DATA[1].lineAdvice = {
//   1: 'Line 1 advice here',
//   2: 'Line 2 advice here',
//   3: 'Line 3 advice here',
//   4: 'Line 4 advice here',
//   5: 'Line 5 advice here',
//   6: 'Line 6 advice here'
// };
// HEXAGRAM_DATA[1].unchangingAdvice = 'Unchanging reading advice here';

// HEXAGRAM 1 - Dynamic (example with advice filled in)
HEXAGRAM_DATA[1].advice = 'Channel your creative energy wisely. This is a time of pure potential and power, but remember that true strength comes from knowing when to act boldly and when to exercise restraint.';
HEXAGRAM_DATA[1].lineAdvice = {
  1: 'Patience is your greatest ally now. Build your foundation quietly.',
  2: 'Seek mentors and trusted advisors who can guide your path forward.',
  3: 'Maintain vigilance and balance. Success requires sustained effort and awareness.',
  4: 'This is your moment to take decisive action. Trust your preparation.',
  5: 'You are at the peak of your power. Use it with wisdom and compassion.',
  6: 'Recognize the limits of ambition. Withdraw before overextension leads to a fall.'
};
HEXAGRAM_DATA[1].unchangingAdvice = 'This stable creative energy asks you to maintain consistent effort and vision. Stay true to your highest principles and the path will unfold naturally.';

// HEXAGRAM 2 — Receptive
HEXAGRAM_DATA[2].advice =
  'Let receptivity be active, not inert. This is a phase for supporting what is already in motion, sensing real needs, and responding without forcing direction. Progress comes through steadiness, follow-through, and reliability—not through assertion or retreat. You advance by being dependable enough that situations align around you. Remain open, but not undefined; clear limits are what make receptivity effective rather than draining.';

HEXAGRAM_DATA[2].lineAdvice = {
  1: 'Conditions are still malleable. Small adjustments made now prevent larger corrections later, so prepare quietly and avoid premature exposure of intent.',
  2: 'Keep the path plain and correct. Do the necessary work without control-seeking, and let outcomes form naturally from consistency.',
  3: 'Stay capable and modest under pressure. Build real value through service and competence, not through image management or reputation-chasing.',
  4: 'Containment is strength here. Guard what matters, regulate output, and resist swinging to extremes when stability is the goal.',
  5: 'Hold dignity through restraint. Influence increases when your conduct is fair, measured, and reliable rather than showy or forceful.',
  6: 'Yielding too far becomes imbalance. Reassert boundaries and redistribute weight before resentment, conflict, or depletion sets in.'
};

HEXAGRAM_DATA[2].unchangingAdvice =
  'Stable receptive conditions reward patience, dependability, and grounded support. When responsiveness is paired with clear limits, what develops is durable, orderly, and sustainable.';


// HEXAGRAM 3 — Zhun / Difficulty at the Beginning
HEXAGRAM_DATA[3].advice =
  'Beginnings are inherently unstable. Confusion, resistance, and delay are not failures but signs that form has not yet consolidated. This phase demands patience, structure, and repeated calibration. Move incrementally, test assumptions, and resist the urge to rush clarity. Early discipline and humility prevent long-term disorder.';

HEXAGRAM_DATA[3].lineAdvice = {
  1: 'Initial hesitation is appropriate. Secure basics, clarify roles, and stabilize conditions before advancing into complexity.',
  2: 'Support may appear but is not yet dependable. Accept help cautiously and avoid binding commitments before trust is earned.',
  3: 'Action without orientation wastes effort. Pause, reassess direction, and simplify the plan until you can move cleanly.',
  4: 'Cooperation can stabilize the start. Accept guidance without surrendering agency, and keep purpose shared and explicit.',
  5: 'Leadership must be careful and protective. Serve the process first, because premature pushing creates breakdown later.',
  6: 'Forcing progress now multiplies friction. Step back, reset expectations, and allow structure to form before renewed effort.'
};

HEXAGRAM_DATA[3].unchangingAdvice =
  'Early difficulty favors those who respect uncertainty, build structure slowly, and adapt without panic. If you treat chaos as part of formation, you emerge with a stronger foundation.';


// HEXAGRAM 4 — Meng / Youthful Folly
HEXAGRAM_DATA[4].advice =
  'This is a phase of instruction, not assertion. Lack of clarity must be met with sincere inquiry rather than defensiveness. Seek guidance deliberately, apply it consistently, and avoid repeating mistakes through pride or impatience. Learning progresses when curiosity is disciplined and correction is welcomed. The aim is competence, not looking competent.';

HEXAGRAM_DATA[4].lineAdvice = {
  1: 'Name what you don’t know early. Openness now prevents small errors from becoming stubborn patterns later.',
  2: 'Proper instruction brings order. Follow sound guidance step by step instead of improvising to save face.',
  3: 'Impulsiveness blocks learning. Restrain action until understanding improves, or you’ll train the wrong habits.',
  4: 'Isolation compounds confusion. Reconnect with reliable sources of insight rather than doubling down alone.',
  5: 'Teachability restores balance. Humility here is not weakness—it is speed, because it reduces wasted loops.',
  6: 'Refusal to learn invites consequence. When advice is ignored, correction arrives through friction instead of teaching.'
};

HEXAGRAM_DATA[4].unchangingAdvice =
  'Progress depends on disciplined learning. Instruction accepted early saves effort and conflict later, and it prevents you from building on false assumptions.';


// HEXAGRAM 5 — Xu / Waiting
HEXAGRAM_DATA[5].advice =
  'Timing governs success here. Action taken too early dissipates strength, while patient readiness preserves it. Prepare thoroughly, secure essential resources, and maintain alert calm without fidgeting for control. Waiting is not passivity; it’s the ability to hold position without leaking energy. When conditions align, the right move becomes obvious and effective.';

HEXAGRAM_DATA[5].lineAdvice = {
  1: 'Wait in a stable place and strengthen basics. Readiness is built through quiet preparation, not anxious motion.',
  2: 'Delay tests your temperament. Keep routines intact and avoid making impatience your decision-maker.',
  3: 'Pressure tempts premature action. Don’t gamble your position just to feel progress.',
  4: 'Tension rises around the edges. Stay composed, watch signals, and keep your reserves protected.',
  5: 'Confidence comes from preparedness. Hold steady and let timing present the opening rather than manufacturing it.',
  6: 'If you force the moment, you pay for it. Withdraw, reset conditions, and return when alignment is real.'
};

HEXAGRAM_DATA[5].unchangingAdvice =
  'Waiting with preparation preserves strength. Endurance keeps you ready for the real opening, and prevents avoidable losses from rushed moves.';


// HEXAGRAM 6 — Song / Conflict
HEXAGRAM_DATA[6].advice =
  'Conflict indicates misaligned aims or methods. Escalation wastes energy and narrows perspective, so don’t make ego your strategy. Clarify facts, define limits, and refuse to argue in bad faith. Seek fair resolution where possible, and disengage when resolution is not available. You win by preserving clarity and resources, not by “defeating” someone.';

HEXAGRAM_DATA[6].lineAdvice = {
  1: 'Avoid initiating dispute. Distance early prevents escalation and keeps options open.',
  2: 'Seek impartial assessment. A fair third lens beats endless self-justification from both sides.',
  3: 'Defending pride worsens outcomes. Yield strategically to protect the bigger objective.',
  4: 'Withdraw from entrenched opposition. Not every fight is worth the cost of attention and energy.',
  5: 'Just arbitration restores order. If you can’t be fair, you can’t truly resolve anything.',
  6: 'Prolonged conflict damages all involved. End it decisively—by agreement, exit, or clear boundaries.'
};

HEXAGRAM_DATA[6].unchangingAdvice =
  'Conflict managed early preserves clarity and momentum. If you keep the goal larger than your ego, you prevent loss that “victory” can’t repair.';


// HEXAGRAM 7 — Shi / The Army
HEXAGRAM_DATA[7].advice =
  'Collective effort requires discipline, hierarchy, and shared purpose. Personal ambition must yield to coordinated action or the group fractures. Establish roles, standards, and accountability before pushing forward. Leadership here is ethical and practical: protect morale, maintain order, and make decisions that serve the mission. Success comes from consistent structure more than dramatic talent.';

HEXAGRAM_DATA[7].lineAdvice = {
  1: 'Disorganization weakens everything. Establish command and rules before you mobilize full effort.',
  2: 'A capable leader stabilizes morale and direction. Lead by competence and care, not by intensity.',
  3: 'Undisciplined action creates internal damage. Correct it quickly before it becomes cultural.',
  4: 'Strategic withdrawal preserves strength. Pull back when conditions don’t support forward motion.',
  5: 'Firm but fair leadership earns loyalty. Standards plus humanity keeps the group coherent.',
  6: 'After success, consolidate rather than celebrate. Order must be maintained or gains evaporate.'
};

HEXAGRAM_DATA[7].unchangingAdvice =
  'Strength lies in disciplined coordination. When structure is clean and leadership is just, collective force becomes reliable instead of chaotic.';


// HEXAGRAM 8 — Bi / Holding Together
HEXAGRAM_DATA[8].advice =
  'Union forms around shared values, not convenience. Test alignment before you commit, because forced cohesion turns into slow sabotage. Choose relationships and alliances that strengthen integrity, not ones that require self-erasure. Loyalty should be earned through consistency and trustworthiness on both sides. The right bond clarifies your path; the wrong bond blurs it.';

HEXAGRAM_DATA[8].lineAdvice = {
  1: 'Early bonds are tentative. Observe behavior and values before you attach your name or future to it.',
  2: 'Sincerity builds real cohesion. Show up consistently and don’t play games with trust.',
  3: 'False unity breeds instability. If you feel you must perform to belong, it’s not solid.',
  4: 'Proper association reinforces purpose. Join what elevates standards, not what dilutes them.',
  5: 'Central integrity attracts loyalty. Lead by steadiness and clear principle rather than persuasion.',
  6: 'Forced belonging ends in fracture. Step away cleanly if alignment cannot be established.'
};

HEXAGRAM_DATA[8].unchangingAdvice =
  'Lasting unity arises from shared principle and tested trust. When belonging is genuine, it strengthens identity instead of weakening it.';


// HEXAGRAM 9 — Xiao Chu / Small Accumulating
HEXAGRAM_DATA[9].advice =
  'Progress is real, but it’s incremental. Large advances are delayed, so treat this as a refinement window: tighten details, strengthen habits, and accumulate small advantages. Constraints aren’t punishment here—they are guidance that prevents waste and channels momentum. Focus on what you can control today, and let compounding do the heavy lifting. The danger is impatience that breaks the container.';

HEXAGRAM_DATA[9].lineAdvice = {
  1: 'Minor restraint prevents missteps. Accept small limits now so you don’t face major correction later.',
  2: 'Steady accumulation builds position. Consistency beats intensity when conditions won’t allow a leap.',
  3: 'Impatience disrupts progress. Don’t turn “not yet” into self-sabotage.',
  4: 'Regulate output and pace. The system improves when you stop overreaching and start aligning.',
  5: 'Measured influence stabilizes outcomes. Keep your hand light but reliable; don’t over-control.',
  6: 'If you push past capacity, pressure snaps back. Respect the ceiling and keep building gradually.'
};

HEXAGRAM_DATA[9].unchangingAdvice =
  'Small gains compound when discipline holds. If you protect the container—habits, systems, limits—progress becomes inevitable, even if slow.';


// HEXAGRAM 10 — Lu / Treading
HEXAGRAM_DATA[10].advice =
  'You’re walking close to power, risk, or sensitive territory. Success depends less on force and more on correct conduct under pressure. Be confident but not arrogant, direct but not provocative. Respect boundaries—yours and others’—and keep your attention sharp. If you behave properly, danger passes without harm and you retain dignity.';

HEXAGRAM_DATA[10].lineAdvice = {
  1: 'Start cautiously and keep your footing. Early humility prevents unnecessary friction with stronger forces.',
  2: 'Proper conduct keeps you safe. Move steadily, speak clearly, and avoid theatrical gestures.',
  3: 'Overconfidence invites risk. Don’t test limits just to prove you can.',
  4: 'Alert restraint prevents damage. Pause before stepping into volatile interactions.',
  5: 'Integrity commands respect. When you stay fair and composed, you can move through danger cleanly.',
  6: 'Recklessness brings consequence. If you ignore signals, correction becomes unavoidable.'
};

HEXAGRAM_DATA[10].unchangingAdvice =
  'Careful conduct sustains progress in risky terrain. When you respect reality’s boundaries, you keep freedom of movement instead of triggering backlash.';


// HEXAGRAM 11 — Tai / Peace
HEXAGRAM_DATA[11].advice =
  'This is a phase of flow, cooperation, and constructive alignment. Don’t waste it on complacency or indulgence; use it to build stable systems and repair weak links. When things are easy, you can invest in foundations that will matter when conditions change. Share benefits fairly, keep communication open, and prevent small issues from growing in comfort’s shadow. Peace is a resource—deploy it deliberately.';

HEXAGRAM_DATA[11].lineAdvice = {
  1: 'Use the opening early. Small actions now create momentum and prevent later stagnation.',
  2: 'Keep relationships balanced. Fairness and consistency maintain harmony better than charm.',
  3: 'Comfort can breed drift. Stay attentive to details so minor issues don’t accumulate unseen.',
  4: 'Support shared progress. Cooperation strengthens what no one can build alone.',
  5: 'Lead with generosity and order. When benefits are distributed well, stability increases.',
  6: 'Peace can turn if neglected. Reinforce foundations and avoid taking harmony for granted.'
};

HEXAGRAM_DATA[11].unchangingAdvice =
  'Peace favors builders. If you invest the good season into structure, the benefits persist when the weather changes.';


// HEXAGRAM 12 — Pi / Standstill
HEXAGRAM_DATA[12].advice =
  'Stagnation is not solved by force; it’s solved by realism and clean boundaries. When the environment won’t support progress, stop wasting energy on pushing and focus on preserving integrity. Reduce exposure to corruption, confusion, or noise, and strengthen what remains reliable. This is a time for inward consolidation, quiet preparation, and selective association. Standstill ends when conditions change—your job is to be ready without degrading yourself.';

HEXAGRAM_DATA[12].lineAdvice = {
  1: 'Recognize the shift early. Reduce commitments and protect your energy from leaking into dead ends.',
  2: 'Don’t seek validation from broken systems. Maintain standards and avoid compromises that stain you.',
  3: 'Trying to force progress now increases friction. Consolidate and keep your position clean.',
  4: 'Choose association carefully. Align with what is principled, not what is merely loud or powerful.',
  5: 'Integrity is your leverage. Quiet steadiness preserves options until the blockage clears.',
  6: 'When decay peaks, exit cleanly. A decisive withdrawal prevents long-term contamination or loss.'
};

HEXAGRAM_DATA[12].unchangingAdvice =
  'Standstill rewards those who preserve integrity and prepare quietly. If you stop feeding what is stagnant, you regain strength for the next opening.';


// HEXAGRAM 13 — Tong Ren / Fellowship with Men
HEXAGRAM_DATA[13].advice =
  'Real fellowship is built on shared purpose and honesty, not on social smoothing. This phase favors collaboration where motives are transparent and principles are aligned. Be clear about what you stand for, and choose communities that can hold truth without punishment. Avoid cliques, hidden agendas, and shallow consensus. When the group is clean, collective strength becomes a force multiplier rather than a compromise.';

HEXAGRAM_DATA[13].lineAdvice = {
  1: 'Start with openness and clear intent. Early transparency prevents later distrust.',
  2: 'Build bonds through consistent actions. Don’t rely on charisma to carry real coordination.',
  3: 'Beware factionalism. If loyalty demands blindness, you’re in the wrong room.',
  4: 'Cooperate without losing principle. Strong groups allow disagreement without rupture.',
  5: 'Unified purpose brings power. Lead by clarity and fairness, and people align naturally.',
  6: 'Distance from the group can be wise. Step back if the collective pulls you off-center.'
};

HEXAGRAM_DATA[13].unchangingAdvice =
  'Fellowship thrives on principled alignment and truthful communication. When motives are clean, collaboration becomes efficient and stabilizing.';


// HEXAGRAM 14 — Da You / Great Possession
HEXAGRAM_DATA[14].advice =
  'You have access to resources, influence, or visibility. The question is whether you can hold it cleanly without inflation or waste. Use what you have to support what is right, not to feed self-importance or indulgence. Prioritize stewardship: allocate wisely, strengthen the base, and reward real contribution. Great possession becomes a blessing when it serves coherence and not ego.';

HEXAGRAM_DATA[14].lineAdvice = {
  1: 'Begin with humility. Early restraint prevents entitlement and keeps judgment clear.',
  2: 'Use resources to stabilize essentials. Invest in foundations rather than appearances.',
  3: 'Don’t flaunt advantage. Quiet competence protects you from envy and backlash.',
  4: 'Share appropriately but not indiscriminately. Discernment keeps generosity effective.',
  5: 'Lead through fairness and good taste. Authority grows when power is exercised with restraint.',
  6: 'At the peak, avoid arrogance. Maintain simplicity and accountability so gains remain clean.'
};

HEXAGRAM_DATA[14].unchangingAdvice =
  'Great possession rewards stewardship. If you use resources to strengthen what matters and stay modest, influence becomes stable rather than volatile.';


// HEXAGRAM 15 — Qian / Modesty
HEXAGRAM_DATA[15].advice =
  'Modesty here is not hiding—it is accurate self-measurement. Reduce excess, remove pretension, and keep effort aligned with reality. When you stop over-stating, you become more effective, because your actions land cleanly and your relationships stabilize. This phase favors consistency, fairness, and quiet excellence. The danger is performative humility that avoids responsibility.';

HEXAGRAM_DATA[15].lineAdvice = {
  1: 'Start by simplifying. Remove unnecessary display and focus on what is essential and true.',
  2: 'Modesty expressed through steady conduct builds trust. Show up reliably, not dramatically.',
  3: 'Do the work without announcing it. Real influence grows from competence sustained over time.',
  4: 'Keep your measure and avoid extremes. Moderation prevents the ego from hijacking decisions.',
  5: 'Use position to serve balance. Fairness and restraint strengthen your authority.',
  6: 'If modesty becomes self-erasure, correct it. True humility includes clear boundaries and responsibility.'
};

HEXAGRAM_DATA[15].unchangingAdvice =
  'Modesty stabilizes outcomes by keeping you aligned with reality. When you reduce excess and act consistently, progress becomes smooth and widely supported.';


// HEXAGRAM 16 — Yu / Enthusiasm
HEXAGRAM_DATA[16].advice =
  'Energy is rising, but it needs direction. Enthusiasm without structure becomes noise, impulsivity, or wasted effort. Channel momentum into preparation, coordination, and decisive steps that match the real moment. Inspire others through clarity and follow-through, not hype. The danger is emotional swell that promises more than it can deliver.';

HEXAGRAM_DATA[16].lineAdvice = {
  1: 'Don’t rush on excitement alone. Ground your enthusiasm in facts and a clear next action.',
  2: 'Mobilize steadily. Consistent rhythm sustains morale better than bursts of intensity.',
  3: 'Avoid getting swept up by group emotion. Keep discernment so you don’t chase the wrong target.',
  4: 'Use momentum to organize. Align people and resources around a realistic plan.',
  5: 'Inspire through reliability. When your actions match your words, enthusiasm becomes power.',
  6: 'If excitement turns manic or manipulative, stop. Reset expectations and return to what is true.'
};

HEXAGRAM_DATA[16].unchangingAdvice =
  'Enthusiasm becomes constructive when it is disciplined. If you pair energy with structure, momentum carries you; if not, it scatters you.';


// HEXAGRAM 17 — Sui / Following
HEXAGRAM_DATA[17].advice =
  'Following is not submission—it is intelligent alignment with what is worth supporting. This phase asks you to recognize a valid lead, a workable pattern, or a necessary sequence, and to cooperate without losing your core. Choose what you follow carefully, because you become shaped by it. The right following reduces friction and increases timing accuracy. The wrong following trades your agency for comfort.';

HEXAGRAM_DATA[17].lineAdvice = {
  1: 'Begin with discernment. Follow what is proven and coherent, not what is merely persuasive.',
  2: 'Loyalty is earned through integrity. Align with what strengthens your standards, not what flatters you.',
  3: 'Don’t follow out of fear or convenience. If it feels like self-betrayal, step back and re-evaluate.',
  4: 'Adapt to the sequence. Good timing comes from cooperating with the actual process, not resisting it.',
  5: 'Following what is right brings support. When alignment is clean, progress becomes smoother.',
  6: 'Blind following becomes captivity. Restore agency by clarifying your limits and priorities.'
};

HEXAGRAM_DATA[17].unchangingAdvice =
  'Following works when it’s guided by principle and discernment. Align with what is real and worthy, and you gain timing without losing yourself.';


// HEXAGRAM 18 — Gu / Work on What Has Been Spoiled
HEXAGRAM_DATA[18].advice =
  'Something in the system is decayed—habits, agreements, assumptions, or neglected maintenance. Don’t treat symptoms as the problem; trace causes, clean the root, and rebuild standards. This is repair work that may feel unglamorous, but it restores power. Be honest about what has rotted and stop protecting dysfunction out of nostalgia. Corrective action now prevents deeper breakdown later.';

HEXAGRAM_DATA[18].lineAdvice = {
  1: 'Start with a clear inventory. Name the rot without dramatizing it, and commit to correction.',
  2: 'Repair requires patience and method. Fix one layer at a time so the solution holds.',
  3: 'Avoid impulsive “purges.” Reforms that are too harsh create new damage while removing old.',
  4: 'Address enabling patterns. If you keep feeding the decay, no repair will last.',
  5: 'Restore integrity through fair correction. Accountability without cruelty rebuilds trust.',
  6: 'If corruption is entrenched, restructure. Sometimes the only repair is replacing the broken frame.'
};

HEXAGRAM_DATA[18].unchangingAdvice =
  'Working on what is spoiled restores long-term strength. When you correct root causes with steady method, the system becomes cleaner, simpler, and more reliable.';


// HEXAGRAM 19 — Lin / Approach
HEXAGRAM_DATA[19].advice =
  'An opening is coming toward you—support, attention, opportunity, or influence. Meet it with readiness and good conduct, not entitlement. This phase favors benevolent leadership and grounded presence: you approach others without condescension and without self-abandonment. Use proximity to understand real needs and to set healthy standards. The caution: openings are temporary, so build something durable while the tide is favorable.';

HEXAGRAM_DATA[19].lineAdvice = {
  1: 'Approach with humility and preparation. Early care establishes trust and reduces friction.',
  2: 'Engage sincerely and listen well. Real closeness comes from understanding, not controlling.',
  3: 'Don’t overreach. If you push intimacy or influence too fast, you create resistance.',
  4: 'Stay attentive to what is asked of you. Respond to real needs, not imagined roles.',
  5: 'Lead with kindness and standards. This is how influence becomes stable rather than personal.',
  6: 'When the moment passes, don’t cling. Consolidate gains and step back gracefully.'
};

HEXAGRAM_DATA[19].unchangingAdvice =
  'Approach rewards readiness, humility, and benevolent firmness. Use the favorable moment to build structures that will outlast the initial opening.';


// HEXAGRAM 20 — Guan / Contemplation
HEXAGRAM_DATA[20].advice =
  'Step back and observe the whole situation, including how you are perceived. This is not the time for constant action; it’s the time for perspective, audit, and recalibration. Watch patterns, incentives, and outcomes—what you repeat, what others reinforce, what is quietly failing. Clear seeing prevents wasted effort and reveals the next correct move. Your presence itself is a signal; refine it intentionally.';

HEXAGRAM_DATA[20].lineAdvice = {
  1: 'Begin with honest self-observation. Small blind spots compound if you refuse to see them.',
  2: 'Look beyond surface events. Identify the pattern generating the outcomes you keep getting.',
  3: 'Correct what you can before acting bigger. Clean perception leads to clean decisions.',
  4: 'Observe systems and power dynamics. Understanding structure prevents naïve choices.',
  5: 'Model the standard you want. People respond to what you embody more than what you say.',
  6: 'If you see decay, don’t rationalize it. Adjust your position and plan accordingly.'
};

HEXAGRAM_DATA[20].unchangingAdvice =
  'Contemplation restores accuracy. When you see clearly—your motives, others’ incentives, the system’s pattern—you stop leaking energy and start moving with precision.';


// HEXAGRAM 21 — Shi He / Biting Through
HEXAGRAM_DATA[21].advice =
  'An obstruction requires decisive correction. This is not a “wait and hope” moment; it’s a moment for clear rules, enforcement, and direct action that removes what blocks progress. Be fair and evidence-based—severity without justice becomes abuse, and softness without enforcement becomes chaos. Identify the exact sticking point, cut through it cleanly, and then return to normal function. The goal is restoration of flow, not punishment for its own sake.';

HEXAGRAM_DATA[21].lineAdvice = {
  1: 'Address small obstruction early. Quick correction prevents the need for harsher measures later.',
  2: 'Use clear evidence and straightforward action. Don’t argue endlessly—apply the appropriate fix.',
  3: 'Avoid excessive force. Overcorrection creates collateral damage and invites resistance.',
  4: 'Be firm with what is clearly wrong. Clean enforcement restores trust in the system.',
  5: 'Just authority resolves the blockage. Fairness plus decisiveness returns momentum.',
  6: 'If the pattern is severe, enforce consequences. Some obstructions only end when they are stopped.'
};

HEXAGRAM_DATA[21].unchangingAdvice =
  'Biting through is about restoring function. When correction is precise and fair, momentum returns and the system becomes safer and clearer.';


// HEXAGRAM 22 — Bi / Grace
HEXAGRAM_DATA[22].advice =
  'Grace is refinement, not disguise. This phase favors clarity of presentation, good taste, and thoughtful form—because form guides attention and reduces friction. Improve design, language, pacing, and aesthetics, but don’t use beauty to cover emptiness. Substance must lead; grace supports what is already real. When you refine without falsifying, you become more persuasive, more readable, and easier to trust.';

HEXAGRAM_DATA[22].lineAdvice = {
  1: 'Start with simple cleanliness. Small refinements to basics produce immediate lift without pretension.',
  2: 'Let form serve function. Beautify what is useful, and remove decoration that confuses the point.',
  3: 'Don’t perform grace for approval. Refinement that’s too eager becomes artificial and unstable.',
  4: 'Improve what is already sound. Strengthen coherence before adding style or flourish.',
  5: 'Grace with humility is powerful. Quiet elegance increases trust more than flashy display.',
  6: 'If you chase appearance over truth, you hollow yourself out. Restore substance, then refine presentation.'
};

HEXAGRAM_DATA[22].unchangingAdvice =
  'Grace supports substance by reducing friction and increasing clarity. When refinement is honest and proportional, it strengthens communication and stabilizes relationships.';




// HEXAGRAM 23 — Bo / Splitting Apart
HEXAGRAM_DATA[23].advice =
  'Structures are breaking down, and resisting the process only increases loss. This is not a time to expand or assert, but to simplify, withdraw, and protect what still has integrity. Let what is unstable fall away rather than propping it up out of fear. Preservation of core values matters more than preserving appearances.';

HEXAGRAM_DATA[23].lineAdvice = {
  1: 'The foundation shows cracks. Reduce load immediately and stop adding new commitments.',
  2: 'Weak supports cannot carry weight. Disengage from unreliable arrangements before damage spreads.',
  3: 'Loss feels personal here, but it is structural. Release attachment rather than exhausting yourself.',
  4: 'Collapse reaches visible levels. Protect essentials and retreat from exposure.',
  5: 'Those at the center must simplify. Holding too much accelerates failure.',
  6: 'The structure can no longer stand. Let it go cleanly so renewal becomes possible.'
};

HEXAGRAM_DATA[23].unchangingAdvice =
  'Splitting apart clears what cannot be sustained. If you protect the core and accept necessary loss, recovery becomes possible.';


// HEXAGRAM 24 — Fu / Return
HEXAGRAM_DATA[24].advice =
  'A return to what is correct becomes possible after deviation. This is a moment of renewal through simplicity, not dramatic reinvention. Resume what was sound, discard what led you astray, and re-establish rhythm. Small, sincere steps matter more than grand declarations.';

HEXAGRAM_DATA[24].lineAdvice = {
  1: 'Return early and without drama. Quick correction prevents deeper complication.',
  2: 'Re-alignment stabilizes the path. Resume what was proven rather than experimenting.',
  3: 'Repeated drifting slows progress. Commit to consistency instead of cycling.',
  4: 'Return through sincerity. Let humility guide the reset.',
  5: 'Centered return restores balance. Correct quietly and move forward steadily.',
  6: 'Delayed return increases cost. Stop postponing the obvious correction.'
};

HEXAGRAM_DATA[24].unchangingAdvice =
  'Return renews strength when it is timely and sincere. Small corrections now prevent major repairs later.';


// HEXAGRAM 25 — Wu Wang / Innocence
HEXAGRAM_DATA[25].advice =
  'Act without hidden agendas or manipulation. This phase rewards honesty, simplicity, and direct engagement with reality. When motives are clean, outcomes align naturally; when they are not, correction arrives swiftly. Don’t over-strategize—respond truthfully to what is in front of you.';

HEXAGRAM_DATA[25].lineAdvice = {
  1: 'Begin with sincerity. Straightforward action prevents unnecessary entanglement.',
  2: 'Stay aligned with what is right. Let results emerge without interference.',
  3: 'Unexpected disruption tests integrity. Respond cleanly rather than defensively.',
  4: 'Hold steady without scheming. Patience preserves innocence.',
  5: 'Trust grows through transparency. Clean intent stabilizes outcomes.',
  6: 'Forcing advantage breaks alignment. Stop before consequences escalate.'
};

HEXAGRAM_DATA[25].unchangingAdvice =
  'Innocence succeeds through clarity of intent. When action is clean, correction is gentle and progress steady.';


// HEXAGRAM 26 — Da Chu / Great Accumulating
HEXAGRAM_DATA[26].advice =
  'Power is being gathered, but it must be restrained and trained. This is not a release phase but a containment phase where discipline matters more than expression. Strength grows through patience, preparation, and ethical control. What you hold now determines how well you act later.';

HEXAGRAM_DATA[26].lineAdvice = {
  1: 'Begin with restraint. Containing impulse preserves strength.',
  2: 'Steady discipline builds capacity. Avoid premature release.',
  3: 'Unchecked force causes damage. Train power before deploying it.',
  4: 'Guard what you’ve built. Containment prevents loss.',
  5: 'Controlled strength earns trust. Patience increases authority.',
  6: 'Release only when ready. Proper timing prevents backlash.'
};

HEXAGRAM_DATA[26].unchangingAdvice =
  'Great accumulation favors discipline over display. When power is trained, it becomes reliable rather than destructive.';


// HEXAGRAM 27 — Yi / Nourishment
HEXAGRAM_DATA[27].advice =
  'Pay attention to what you take in and what you feed others. Nourishment here is physical, mental, and ethical. Habits shape capacity more than effort does. Correct the source before correcting the outcome.';

HEXAGRAM_DATA[27].lineAdvice = {
  1: 'Begin with self-care fundamentals. Poor input weakens everything else.',
  2: 'Choose nourishment carefully. What sustains you determines your stability.',
  3: 'Excess or neglect creates imbalance. Regulate intake and output.',
  4: 'Support others without depletion. Boundaries preserve nourishment.',
  5: 'Right nourishment strengthens leadership. Care becomes authority.',
  6: 'If sources are corrupt, stop feeding them. Redirect nourishment wisely.'
};

HEXAGRAM_DATA[27].unchangingAdvice =
  'Nourishment determines resilience. When inputs are clean and proportionate, strength follows naturally.';


// HEXAGRAM 28 — Da Guo / Great Exceeding
HEXAGRAM_DATA[28].advice =
  'A structure is under strain from excessive load. This moment calls for decisive adjustment rather than endurance alone. Reinforce what can hold, release what cannot, and act before collapse forces the issue. Courage here means correcting imbalance, not carrying it heroically.';

HEXAGRAM_DATA[28].lineAdvice = {
  1: 'Early signs of strain appear. Act now to redistribute weight.',
  2: 'Support must be strengthened. Reinforce before proceeding.',
  3: 'The load exceeds capacity. Continuing invites failure.',
  4: 'Adjustment stabilizes the structure. Reduce pressure strategically.',
  5: 'Central support is tested. Act decisively but proportionately.',
  6: 'Collapse follows denial. Choose correction over sacrifice.'
};

HEXAGRAM_DATA[28].unchangingAdvice =
  'Great exceeding demands structural change. When load and capacity realign, stability returns.';


// HEXAGRAM 29 — Kan / The Abysmal
HEXAGRAM_DATA[29].advice =
  'You are moving through repeated difficulty or danger. Survival depends on consistency, integrity, and correct procedure. Panic and shortcuts increase risk. Trust method, maintain clarity, and move one step at a time.';

HEXAGRAM_DATA[29].lineAdvice = {
  1: 'Enter danger cautiously. Awareness prevents escalation.',
  2: 'Hold to what is correct. Routine provides stability.',
  3: 'Repeated risk tests endurance. Avoid reckless confidence.',
  4: 'Support reduces danger. Don’t isolate.',
  5: 'Centered conduct preserves safety. Integrity guides passage.',
  6: 'Exit carefully. Rushing increases loss.'
};

HEXAGRAM_DATA[29].unchangingAdvice =
  'The abyss is crossed through steadiness. Method and integrity turn danger into passage.';


// HEXAGRAM 30 — Li / The Clinging
HEXAGRAM_DATA[30].advice =
  'Clarity, insight, and awareness are central now. What you attach to shapes perception and direction. Align with what is illuminating, not consuming. Maintain discernment so brightness does not turn into fixation.';

HEXAGRAM_DATA[30].lineAdvice = {
  1: 'Initial clarity appears. Stabilize it with discipline.',
  2: 'Right attachment sustains insight. Choose carefully.',
  3: 'Excess intensity burns out clarity. Moderate engagement.',
  4: 'Distraction weakens focus. Re-center attention.',
  5: 'Balanced illumination guides others. Clarity becomes service.',
  6: 'If fixation sets in, detach. Restore flexibility.'
};

HEXAGRAM_DATA[30].unchangingAdvice =
  'Clinging works when balanced. Clear awareness sustained gently becomes guidance rather than obsession.';


// HEXAGRAM 31 — Xian / Influence
HEXAGRAM_DATA[31].advice =
  'Influence arises through responsiveness and mutual resonance. Force repels, while attunement attracts. This phase favors subtle leadership and emotional intelligence. Stay open without surrendering direction.';

HEXAGRAM_DATA[31].lineAdvice = {
  1: 'Initial attraction is subtle. Let it develop naturally.',
  2: 'Mutual responsiveness strengthens bonds. Avoid coercion.',
  3: 'Impatience disrupts resonance. Stay receptive.',
  4: 'Balanced influence stabilizes connection. Listen actively.',
  5: 'Right influence moves others willingly. Integrity leads.',
  6: 'Over-influence breaks trust. Restore equilibrium.'
};

HEXAGRAM_DATA[31].unchangingAdvice =
  'True influence is reciprocal. When alignment is mutual, movement requires little force.';


// HEXAGRAM 32 — Heng / Duration
HEXAGRAM_DATA[32].advice =
  'Sustained effort over time brings results. Consistency matters more than intensity. Establish rhythms you can maintain and commitments you can honor. Endurance stabilizes progress when direction is sound.';

HEXAGRAM_DATA[32].lineAdvice = {
  1: 'Begin with realistic pacing. Sustainability matters.',
  2: 'Steady conduct builds trust. Avoid abrupt changes.',
  3: 'Inconsistency weakens outcomes. Recommit to rhythm.',
  4: 'Adapt without abandoning direction. Flexibility preserves duration.',
  5: 'Long-term integrity brings success. Patience compounds.',
  6: 'If stagnation sets in, reassess. Duration requires renewal.'
};

HEXAGRAM_DATA[32].unchangingAdvice =
  'Duration rewards those who align pace with reality. When effort is sustainable, progress persists.';


// HEXAGRAM 33 — Dun / Retreat
HEXAGRAM_DATA[33].advice =
  'Strategic withdrawal preserves strength. Retreat here is not defeat but repositioning. Step back from what cannot be engaged cleanly and protect your advantage. Distance restores clarity and future leverage.';

HEXAGRAM_DATA[33].lineAdvice = {
  1: 'Withdraw early. Timely retreat prevents loss.',
  2: 'Maintain dignity while disengaging. Clean exits matter.',
  3: 'Partial retreat invites trouble. Be decisive.',
  4: 'Distance restores perspective. Use it wisely.',
  5: 'Strategic withdrawal strengthens position. Preserve resources.',
  6: 'Clinging to retreat creates stagnation. Prepare to re-enter later.'
};

HEXAGRAM_DATA[33].unchangingAdvice =
  'Retreat preserves what matters. When you disengage cleanly, future action remains possible.';


// HEXAGRAM 34 — Da Zhuang / Great Power
HEXAGRAM_DATA[34].advice =
  'Strength is present, but how it is used determines outcome. Power without restraint creates resistance. Apply force only where appropriate and with clear purpose. True strength includes self-control.';

HEXAGRAM_DATA[34].lineAdvice = {
  1: 'Initial power must be contained. Restraint prevents backlash.',
  2: 'Use strength proportionately. Overreach invites resistance.',
  3: 'Force without clarity disrupts order. Pause before acting.',
  4: 'Correct application restores balance. Act decisively but fairly.',
  5: 'Centered strength earns support. Control amplifies power.',
  6: 'Excessive force collapses authority. Rebalance immediately.'
};

HEXAGRAM_DATA[34].unchangingAdvice =
  'Great power succeeds through restraint. When strength serves order, it remains effective.';


// HEXAGRAM 35 — Jin / Progress
HEXAGRAM_DATA[35].advice =
  'Advancement is possible through visibility and right conduct. Make contributions clear without boasting. Align with supportive conditions and maintain ethical momentum. Progress accelerates when trust is established.';

HEXAGRAM_DATA[35].lineAdvice = {
  1: 'Begin modestly. Earn momentum through reliability.',
  2: 'Support appears through recognition. Stay consistent.',
  3: 'Overexposure risks backlash. Pace visibility.',
  4: 'Clear contribution advances position. Stay grounded.',
  5: 'Fair recognition strengthens morale. Share success.',
  6: 'If progress stalls, reassess alignment. Adjust course.'
};

HEXAGRAM_DATA[35].unchangingAdvice =
  'Progress thrives on clarity and trust. When advancement is earned, it sustains itself.';


// HEXAGRAM 36 — Ming Yi / Darkening of the Light
HEXAGRAM_DATA[36].advice =
  'Clarity must be protected under adverse conditions. Open expression may invite harm, so discretion is necessary. Preserve inner truth while adapting outward behavior. Survival precedes expression.';

HEXAGRAM_DATA[36].lineAdvice = {
  1: 'Withdraw light early. Visibility invites danger.',
  2: 'Adapt outwardly without inner compromise. Flexibility protects truth.',
  3: 'Direct exposure causes harm. Reduce risk.',
  4: 'Strategic concealment preserves capacity. Wait for safety.',
  5: 'Inner clarity remains intact. Endurance sustains hope.',
  6: 'If suppression becomes total, relocate. Preservation matters.'
};

HEXAGRAM_DATA[36].unchangingAdvice =
  'Darkening protects the light. When conditions improve, clarity can re-emerge intact.';


// HEXAGRAM 37 — Jia Ren / The Family
HEXAGRAM_DATA[37].advice =
  'Order begins in close systems. Clear roles, responsibilities, and boundaries stabilize the whole. Leadership here is ethical and consistent rather than authoritarian. Small structures shape long-term culture.';

HEXAGRAM_DATA[37].lineAdvice = {
  1: 'Establish clear roles early. Ambiguity breeds conflict.',
  2: 'Consistency builds trust. Lead by example.',
  3: 'Disorder weakens cohesion. Correct gently but firmly.',
  4: 'Support strengthens bonds. Care sustains order.',
  5: 'Balanced authority stabilizes the group. Fairness matters.',
  6: 'If rules collapse, reset structure. Rebuild deliberately.'
};

HEXAGRAM_DATA[37].unchangingAdvice =
  'Family order reflects inner order. When foundations are clear, harmony follows.';


// HEXAGRAM 38 — Kui / Opposition
HEXAGRAM_DATA[38].advice =
  'Difference does not require conflict. Recognize divergence without forcing agreement. Maintain integrity while allowing parallel paths. Respectful distance preserves relationship.';

HEXAGRAM_DATA[38].lineAdvice = {
  1: 'Acknowledge difference early. Clarity prevents misunderstanding.',
  2: 'Maintain courtesy without conformity. Boundaries matter.',
  3: 'Forced agreement creates friction. Allow separation.',
  4: 'Small cooperation remains possible. Choose wisely.',
  5: 'Respect sustains connection. Integrity bridges difference.',
  6: 'If opposition hardens, disengage. Protect alignment.'
};

HEXAGRAM_DATA[38].unchangingAdvice =
  'Opposition can coexist with respect. When differences are honored, conflict lessens.';


// HEXAGRAM 39 — Jian / Obstruction
HEXAGRAM_DATA[39].advice =
  'Progress is blocked by external or internal obstacles. Pushing forward increases strain. Seek alternative routes, support, or repositioning. Adaptation restores movement.';

HEXAGRAM_DATA[39].lineAdvice = {
  1: 'Recognize the block. Stop forcing movement.',
  2: 'Seek assistance. Support reduces obstruction.',
  3: 'Direct advance fails. Re-route strategy.',
  4: 'Strategic pause restores clarity. Observe carefully.',
  5: 'Leadership adjusts direction. Flexibility matters.',
  6: 'If blocked completely, withdraw. Re-enter later.'
};

HEXAGRAM_DATA[39].unchangingAdvice =
  'Obstruction teaches adaptability. When force fails, intelligence prevails.';


// HEXAGRAM 40 — Xie / Release
HEXAGRAM_DATA[40].advice =
  'Tension can now be resolved. Release comes through clarification, forgiveness, or decisive closure. Avoid dragging old burdens forward. Clean resolution restores energy and momentum.';

HEXAGRAM_DATA[40].lineAdvice = {
  1: 'Begin releasing small tensions. Early relief stabilizes.',
  2: 'Clarify misunderstandings. Communication dissolves knots.',
  3: 'Lingering resentment slows progress. Let it go.',
  4: 'Decisive closure restores flow. Act cleanly.',
  5: 'Fair resolution strengthens trust. Balance matters.',
  6: 'If release is resisted, enforce it. Closure may be necessary.'
};

HEXAGRAM_DATA[40].unchangingAdvice =
  'Release restores movement. When burdens drop, clarity and energy return.';


// HEXAGRAM 41 — Sun / Decrease
HEXAGRAM_DATA[41].advice =
  'Reduction strengthens what remains. Voluntary simplicity restores balance. Remove excess, redistribute resources, and focus on essentials. Sacrifice made consciously becomes investment.';

HEXAGRAM_DATA[41].lineAdvice = {
  1: 'Begin reducing excess. Small cuts create space.',
  2: 'Simplification clarifies priorities. Less improves focus.',
  3: 'Unbalanced reduction harms morale. Adjust carefully.',
  4: 'Sharing loss builds trust. Fairness stabilizes.',
  5: 'Voluntary decrease brings gain. Intention matters.',
  6: 'Forced loss teaches harshly. Choose reduction early.'
};

HEXAGRAM_DATA[41].unchangingAdvice =
  'Decrease restores proportion. When excess is removed, strength concentrates.';


// HEXAGRAM 42 — Yi / Increase
HEXAGRAM_DATA[42].advice =
  'Growth is supported when generosity and effort align. Increase here favors contribution over accumulation. Invest where returns strengthen the whole. Expansion guided by ethics sustains momentum.';

HEXAGRAM_DATA[42].lineAdvice = {
  1: 'Begin by giving. Circulation generates growth.',
  2: 'Support flows toward effort. Act constructively.',
  3: 'Unbalanced gain creates tension. Share increase.',
  4: 'Directed investment strengthens structure. Focus matters.',
  5: 'Just leadership multiplies benefit. Fairness expands reach.',
  6: 'Overexpansion destabilizes gains. Regulate growth.'
};

HEXAGRAM_DATA[42].unchangingAdvice =
  'Increase thrives on contribution. When growth serves balance, it endures.';


// HEXAGRAM 43 — Guai / Breakthrough
HEXAGRAM_DATA[43].advice =
  'A decisive statement or action is required. Delay weakens authority and clarity. Act openly, justly, and without malice. Breakthrough clears obstruction but must remain principled.';

HEXAGRAM_DATA[43].lineAdvice = {
  1: 'Begin with clear intent. Hesitation dilutes impact.',
  2: 'State truth calmly. Precision matters.',
  3: 'Avoid emotional outbursts. Control preserves legitimacy.',
  4: 'Timing sharpens effect. Act when conditions support.',
  5: 'Just authority completes breakthrough. Fairness stabilizes outcome.',
  6: 'If force exceeds justice, backlash follows. Correct immediately.'
};

HEXAGRAM_DATA[43].unchangingAdvice =
  'Breakthrough restores order when guided by integrity. Decisiveness without cruelty resolves stalemate.';


// HEXAGRAM 44 — Gou / Coming to Meet
HEXAGRAM_DATA[44].advice =
  'A powerful influence appears suddenly. Engagement carries risk if boundaries are unclear. Do not invite what cannot be controlled. Early discernment prevents entanglement.';

HEXAGRAM_DATA[44].lineAdvice = {
  1: 'Notice the approach early. Small allowance creates large problems.',
  2: 'Maintain firm boundaries. Charm does not equal safety.',
  3: 'Attraction without restraint destabilizes. Step back.',
  4: 'Contain influence immediately. Delay increases cost.',
  5: 'Authority requires refusal here. Say no cleanly.',
  6: 'If entangled, disengage decisively. Prolonging worsens outcome.'
};

HEXAGRAM_DATA[44].unchangingAdvice =
  'Coming to meet tests discernment. When boundaries are firm early, danger is avoided.'


// HEXAGRAM 45 — Cui / Gathering Together
HEXAGRAM_DATA[45].advice =
  'Forces are converging, and concentration creates power. This is a time to gather people, resources, and intent around a clear center, not around emotion or spectacle. Unity requires a shared purpose, transparent leadership, and a simple plan that people can actually follow. If you try to gather without standards, you attract chaos and opportunists. Stabilize the base first: define roles, set boundaries, and keep communication clean. When the group coheres, momentum becomes real and sustaining.';

HEXAGRAM_DATA[45].lineAdvice = {
  1: 'Early gathering needs a clear invitation and a clear container. If you don’t define the terms, confusion defines them for you.',
  2: 'Gather with sincerity and consistency. Trust is built through steady follow-through, not persuasive talk.',
  3: 'Crowds amplify both strength and disorder. Reduce drama, reinforce standards, and keep the purpose visible.',
  4: 'A reliable center stabilizes the group. Lead by clarity and accountability, not by trying to please everyone.',
  5: 'When leadership is just, people align naturally. Use influence to unify around principle rather than personality.',
  6: 'If gathering becomes emotional turbulence, step back and re-center. Consolidate what is stable and release what is disruptive.'
};

HEXAGRAM_DATA[45].unchangingAdvice =
  'Gathering works when the center is clear and trustworthy. When purpose and standards are explicit, collective strength becomes focused instead of scattered.';


// HEXAGRAM 46 — Sheng / Pushing Upward
HEXAGRAM_DATA[46].advice =
  'Progress comes through steady ascent rather than sudden breakthrough. This is a growth phase where patience, humility, and consistent effort move you upward step by step. Seek support from what is stable: mentors, proven methods, and healthy routines. Don’t try to skip levels—each layer of competence you build becomes future leverage. Advancement here is earned through reliability and correct attitude. If you keep the pace sustainable, momentum becomes unstoppable.';

HEXAGRAM_DATA[46].lineAdvice = {
  1: 'Begin with small, consistent steps. Early steadiness matters more than early speed.',
  2: 'Support and guidance help your ascent. Accept instruction without defensiveness, and keep your work clean.',
  3: 'Obstacles appear as you rise. Treat them as training, not as proof you should quit.',
  4: 'The way upward requires discipline. Keep your methods simple and repeatable so progress doesn’t depend on mood.',
  5: 'When effort and integrity align, advancement becomes natural. Stay humble, and let results accumulate.',
  6: 'Near the top, don’t become careless. Maintain the same discipline that got you here, or you’ll slide backward.'
};

HEXAGRAM_DATA[46].unchangingAdvice =
  'Pushing upward is slow power. When you climb with patience and correct support, the progress becomes durable and self-reinforcing.';


// HEXAGRAM 47 — Kun / Oppression (Exhaustion)
HEXAGRAM_DATA[47].advice =
  'You are constrained, depleted, or pressured by circumstances. The mistake here is to panic, over-explain, or burn what remains of your reserves. Conserve energy, simplify demands, and focus on essentials that keep you stable. This is a test of inner strength: can you hold integrity when comfort and options shrink? Seek clean support, but avoid dependence that costs your autonomy. When you endure without self-betrayal, conditions eventually shift.';

HEXAGRAM_DATA[47].lineAdvice = {
  1: 'Acknowledge constraint and reduce output. Stop pretending you can run at full capacity under pressure.',
  2: 'Support may be available but imperfect. Take what helps without attaching your fate to unreliable hands.',
  3: 'Struggling blindly increases exhaustion. Pause, reassess, and choose the smallest effective action.',
  4: 'Speak carefully and act simply. In tight conditions, precision beats intensity.',
  5: 'Dignity under pressure earns real respect. Keep integrity intact and refuse humiliating compromises.',
  6: 'If endurance turns into self-harm, change the strategy. Exit what is crushing you and rebuild slowly.'
};

HEXAGRAM_DATA[47].unchangingAdvice =
  'Oppression teaches economy and inner firmness. When you protect essentials and keep integrity, you outlast the squeeze and regain leverage.';


// HEXAGRAM 48 — Jing / The Well
HEXAGRAM_DATA[48].advice =
  'The well represents a stable source that can nourish many—but only if maintained and accessed correctly. This is a time to fix the infrastructure: restore routines, repair systems, and clarify how support is delivered. Don’t confuse surface activity with real nourishment; go to the source. If the “bucket” is broken—tools, habits, communication—no one benefits, even if the resource exists. Improve the method of drawing, not just the idea of having supply. Sustainable value comes from upkeep and shared access.';

HEXAGRAM_DATA[48].lineAdvice = {
  1: 'The source exists, but access is poor. Repair the basics so nourishment can actually be drawn.',
  2: 'If the method is flawed, results stay thin. Fix tools and processes before blaming the resource.',
  3: 'Neglect makes the well unusable. Clean out decay and restore function through steady maintenance.',
  4: 'Rebuilding infrastructure takes time. Do it carefully so the system becomes reliable again.',
  5: 'A well-maintained source benefits many. Share access with standards, not with chaos.',
  6: 'When the well is restored, use it consistently. Sustainable nourishment comes from regular draw and upkeep.'
};

HEXAGRAM_DATA[48].unchangingAdvice =
  'The well is long-term support. Maintenance and correct access turn potential into real nourishment, for you and for others.';


// HEXAGRAM 49 — Ge / Revolution (Molting)
HEXAGRAM_DATA[49].advice =
  'Change is necessary, but it must be timed and justified. Revolution succeeds when it is rooted in truth, supported by clear reasons, and executed with discipline. Don’t change out of mood, resentment, or boredom—change because the old form no longer fits reality. Communicate clearly, remove what is obsolete, and install what is workable. Expect resistance: people resist uncertainty more than they resist change. When you act with integrity, the transition becomes clean rather than chaotic.';

HEXAGRAM_DATA[49].lineAdvice = {
  1: 'Don’t announce revolution too early. Prepare the new form quietly before confronting the old.',
  2: 'The moment becomes ripe. Move decisively with clear reasons so others can understand the shift.',
  3: 'If you rush, you create backlash. Pace the change and secure real support before escalation.',
  4: 'Correct reform is possible. Remove what is outdated and replace it with something functional, not just different.',
  5: 'Leadership in change must be just. When motives are clean, resistance decreases and trust grows.',
  6: 'After change, stabilize. Consolidate the new order or you’ll relapse into disorder.'
};

HEXAGRAM_DATA[49].unchangingAdvice =
  'Revolution is successful when it is ethical, timely, and structured. Change without integrity becomes chaos; change with integrity becomes renewal.';


// HEXAGRAM 50 — Ding / The Cauldron
HEXAGRAM_DATA[50].advice =
  'This is a transformation phase: raw material becomes nourishment through the right vessel and heat. Focus on upgrading the container—systems, values, culture, and tools—so your effort produces higher-quality outcomes. Refinement matters more than volume. Nourish what is essential: learning, ethics, health, and stable contribution. When the vessel is strong, your work feeds others and elevates you. Treat this as craft: careful, deliberate, and principled.';

HEXAGRAM_DATA[50].lineAdvice = {
  1: 'Start by cleaning the vessel. Remove what contaminates the process—bad habits, unclear standards, wasted inputs.',
  2: 'Adjust the method. Small improvements in process create large improvements in output.',
  3: 'If the vessel is unstable, results spill. Reinforce structure before increasing intensity.',
  4: 'Transformation requires steady heat. Keep consistency and avoid erratic swings in effort.',
  5: 'When the vessel is well-formed, value increases. Share nourishment responsibly and keep standards high.',
  6: 'At peak refinement, remain humble. Protect quality and avoid turning success into vanity.'
};

HEXAGRAM_DATA[50].unchangingAdvice =
  'The cauldron is about refined value. When your container and method improve, everything you create becomes more nourishing and sustainable.';


// HEXAGRAM 51 — Zhen / The Arousing (Thunder)
HEXAGRAM_DATA[51].advice =
  'Shock arrives to wake you up, not to destroy you. The key is how you respond: panic scatters you, while composure converts shock into clarity and corrective action. Expect disruption and keep your nervous system steady—breathe, simplify, and act on essentials first. This is a moment to reset priorities instantly. Once the first jolt passes, you can rebuild with better alignment. Courage here is staying functional under surprise.';

HEXAGRAM_DATA[51].lineAdvice = {
  1: 'The first shock hits hard. Stabilize your body and mind before making decisions.',
  2: 'After the jolt, regain composure. Act on the most urgent essential and ignore the rest for now.',
  3: 'Secondary shocks test resilience. Stay steady and avoid dramatic reactions that create extra damage.',
  4: 'Use the disruption as information. Identify what failed and adjust systems accordingly.',
  5: 'If you remain centered, others follow your stability. Calm leadership turns fear into order.',
  6: 'If shock becomes chronic, change conditions. Reduce exposure and rebuild a safer structure.'
};

HEXAGRAM_DATA[51].unchangingAdvice =
  'Thunder teaches composure. When you stay steady under surprise, you convert chaos into correction and emerge stronger.';


// HEXAGRAM 52 — Gen / Keeping Still (Mountain)
HEXAGRAM_DATA[52].advice =
  'Stillness is the medicine now. This is not withdrawal out of avoidance, but a deliberate pause that stops reactive loops. Quiet your mind, reduce stimulation, and return to the simplest next step. When you hold still, you see what is true rather than what anxiety projects. Use this phase to reset boundaries, posture, and attention. From true stillness, the next action becomes clean and unforced.';

HEXAGRAM_DATA[52].lineAdvice = {
  1: 'Begin by stopping the immediate reaction. Create a small pocket of silence before you speak or act.',
  2: 'Hold still in the middle of movement. Let the body settle so the mind can follow.',
  3: 'Restlessness will tempt you to break the pause. Stay with stillness long enough for clarity to emerge.',
  4: 'Reduce inputs and distractions. The mind becomes calm when the environment stops pulling it.',
  5: 'Centered stillness restores dignity. You don’t need to prove anything when you are stable.',
  6: 'If you cling to stillness to avoid life, that is not stillness. Return to action when clarity is present.'
};

HEXAGRAM_DATA[52].unchangingAdvice =
  'Keeping still restores alignment. When reactivity ends, perception improves and action becomes precise instead of compulsive.';


// HEXAGRAM 53 — Jian / Development (Gradual Progress)
HEXAGRAM_DATA[53].advice =
  'Progress is gradual, like a tree growing or a journey that unfolds stage by stage. This is not a sprint—rushing breaks what needs time to root. Build in sequence: foundation, stability, then expansion. Let trust, skill, or relationship develop naturally through consistency. Small steps taken correctly outperform big steps taken prematurely. When you honor pacing, the outcome becomes durable and respected.';

HEXAGRAM_DATA[53].lineAdvice = {
  1: 'Start with a modest, stable foothold. Don’t demand rapid results from a process that requires rooting.',
  2: 'Progress continues through consistency. Maintain the same standards day to day.',
  3: 'Impatience creates instability. Slow down before you force a leap you can’t sustain.',
  4: 'Move to the next level only when the current one is secure. Sequence protects growth.',
  5: 'Maturity arrives through steady development. Let credibility be earned by time and action.',
  6: 'Near completion, remain patient. The final stages require as much care as the first.'
};

HEXAGRAM_DATA[53].unchangingAdvice =
  'Development rewards pacing and sequence. When you grow step by step, stability becomes natural and progress lasts.';


// HEXAGRAM 54 — Gui Mei / The Marrying Maiden
HEXAGRAM_DATA[54].advice =
  'This is a subordinate or secondary position, where leverage is limited and expectations must be realistic. Don’t overpromise, don’t assume equal power, and don’t try to control what you cannot. Act with dignity within constraints and protect your long-term interests. You can still benefit, but only through discretion and clear boundaries. If you try to force status, the situation punishes you.';

HEXAGRAM_DATA[54].lineAdvice = {
  1: 'Recognize your position clearly. Work within limits instead of fighting the hierarchy blindly.',
  2: 'Act with modesty and discipline. Careful conduct prevents unnecessary consequences.',
  3: 'Desire for control creates trouble. Accept what is secondary and avoid manipulative moves.',
  4: 'Wait for proper timing rather than pushing. Rushing increases imbalance and loss.',
  5: 'Dignity within constraints earns respect. Keep standards even if the role is limited.',
  6: 'If the arrangement is degrading, exit. Self-respect matters more than short-term gain.'
};

HEXAGRAM_DATA[54].unchangingAdvice =
  'The marrying maiden teaches realism about power. When you accept constraints and protect dignity, you avoid traps and preserve future options.';


// HEXAGRAM 55 — Feng / Abundance
HEXAGRAM_DATA[55].advice =
  'Abundance brings visibility, activity, and opportunity—but also the risk of overload and arrogance. Use the bright moment to build and distribute wisely, not to inflate yourself or waste resources. Prioritize what matters, delegate what you can, and keep communication simple. Abundance is temporary, so invest it into structures that last. If you try to hold everything alone, the abundance turns into exhaustion. Lead with clarity and proportion.';

HEXAGRAM_DATA[55].lineAdvice = {
  1: 'Momentum arrives quickly. Organize early so abundance doesn’t become chaos.',
  2: 'Clarity prevents overwhelm. Keep priorities tight and don’t chase every option.',
  3: 'Visibility amplifies mistakes. Maintain discipline and avoid careless behavior.',
  4: 'Don’t isolate in the spotlight. Seek support and delegate to keep the system stable.',
  5: 'Use abundance to nourish the whole. Fair distribution builds loyalty and durability.',
  6: 'When abundance begins to fade, don’t panic. Consolidate gains and simplify before the decline.'
};

HEXAGRAM_DATA[55].unchangingAdvice =
  'Abundance is a peak season. When you use it to build durable structure and share benefits fairly, it strengthens you long after the brightness passes.';


// HEXAGRAM 56 — Lü / The Wanderer
HEXAGRAM_DATA[56].advice =
  'You are in a transitional state: not fully rooted, moving through unfamiliar territory. Success depends on adaptability, humility, and careful conduct. Don’t demand permanence from what is temporary; treat this as scouting and learning. Keep your footprint light, avoid provoking conflict, and protect essentials. Build small alliances, not heavy entanglements. When the time comes, you can settle—after you’ve learned the terrain.';

HEXAGRAM_DATA[56].lineAdvice = {
  1: 'Start with modest expectations. Stay observant and avoid drawing attention unnecessarily.',
  2: 'Find stable shelter and routine where possible. Small steadiness protects you while moving.',
  3: 'Carelessness creates trouble quickly. Respect local rules and avoid emotional overreactions.',
  4: 'Keep resources secure. Travel light but prepared, and don’t overshare plans.',
  5: 'Good conduct earns help in strange places. Courtesy and integrity open doors.',
  6: 'If you become arrogant or reckless, you lose protection. Re-center and move on before damage spreads.'
};

HEXAGRAM_DATA[56].unchangingAdvice =
  'The wanderer thrives through humility and adaptability. When you keep conduct clean and remain observant, transition becomes opportunity instead of risk.';


// HEXAGRAM 57 — Xun / The Gentle (Wind)
HEXAGRAM_DATA[57].advice =
  'Influence works through gentle persistence, like wind shaping a landscape. This is a time for steady pressure, repeated clarity, and small adjustments that accumulate into real change. Don’t try to force a breakthrough; instead, penetrate the problem through consistency and refinement. Pay attention to subtle signals, hidden assumptions, and the quiet leverage points. Communication matters—be clear, calm, and repetitive when needed. Over time, softness becomes power.';

HEXAGRAM_DATA[57].lineAdvice = {
  1: 'Begin with small corrections. Gentle persistence works better than a dramatic push.',
  2: 'Seek guidance or a clear reference point. Subtle problems are solved with accurate maps.',
  3: 'Indecision weakens penetration. Choose a direction and apply steady pressure.',
  4: 'Use discretion. Influence grows when you act quietly and consistently rather than announcing everything.',
  5: 'Clear, repeated messaging changes conditions. Stay calm and keep refining the approach.',
  6: 'If gentleness becomes avoidance, stop. Softness must still move; reassert direction and continue.'
};

HEXAGRAM_DATA[57].unchangingAdvice =
  'The gentle succeeds through repetition and subtle leverage. When you keep showing up with clarity, the environment gradually reshapes around your intent.';


// HEXAGRAM 58 — Dui / The Joyous (Lake)
HEXAGRAM_DATA[58].advice =
  'Joy is a resource, but it must be clean. This phase favors connection, open exchange, and morale-building communication. Share warmth and truth, and use pleasure to strengthen bonds rather than to escape reality. Beware of shallow charm, people-pleasing, or indulgence that weakens discipline. When joy is grounded, it becomes resilience and persuasion. Keep it honest, and it stays nourishing.';

HEXAGRAM_DATA[58].lineAdvice = {
  1: 'Start with simple friendliness. Warmth opens doors when it is sincere and not strategic.',
  2: 'Joy grows through honest exchange. Say what is true without harshness.',
  3: 'Avoid dependency on approval. If joy becomes performance, it loses power.',
  4: 'Choose companionship wisely. The wrong circle turns joy into distraction.',
  5: 'Grounded joy strengthens leadership. Morale rises when trust is real.',
  6: 'If pleasure turns into indulgence, correct it. Restore discipline so joy remains clean.'
};

HEXAGRAM_DATA[58].unchangingAdvice =
  'The joyous thrives on sincerity and healthy connection. When pleasure is honest and proportionate, it becomes a stabilizing force rather than a leak.';


// HEXAGRAM 59 — Huan / Dispersion
HEXAGRAM_DATA[59].advice =
  'Barriers can dissolve now, but only through clear intent and steady action. Dispersion is about breaking up stagnation—misunderstandings, rigid positions, frozen emotion, or blocked collaboration. Use communication, ritual, or structure to re-open flow. Don’t scatter yourself aimlessly; dissolve what blocks and then re-center. When the knot loosens, rebuild coherence immediately. Otherwise, dispersion becomes drift.';

HEXAGRAM_DATA[59].lineAdvice = {
  1: 'Begin by loosening the smallest knot. Early relief creates space for larger resolution.',
  2: 'Gather support to dissolve barriers. Community and shared purpose help thaw stagnation.',
  3: 'Don’t disperse your energy indiscriminately. Target the blockage and keep your center intact.',
  4: 'Use clear signals and clean agreements. Confusion dissolves when terms are explicit.',
  5: 'Lead with sincerity and stabilizing structure. Dissolution needs a container or it becomes chaos.',
  6: 'After dispersion, consolidate. Restore boundaries and routines so the system doesn’t drift.'
};

HEXAGRAM_DATA[59].unchangingAdvice =
  'Dispersion restores flow by dissolving barriers. When you dissolve what blocks and then re-center quickly, movement returns without chaos.';


// HEXAGRAM 60 — Jie / Limitation
HEXAGRAM_DATA[60].advice =
  'Limits are protective and clarifying now. Proper boundaries reduce waste, prevent overload, and make progress sustainable. This is a time to define rules, budgets, schedules, and “no’s” that keep you stable. Limitation should be firm but humane—too loose creates chaos, too harsh creates resentment and collapse. Choose constraints that serve your real goals, not constraints that punish you. When limits are clean, freedom increases inside the container.';

HEXAGRAM_DATA[60].lineAdvice = {
  1: 'Start by setting simple rules. Small limits prevent the system from leaking energy.',
  2: 'Humane structure works best. Constraints should guide behavior without crushing morale.',
  3: 'If limitations feel suffocating, adjust. Over-tight control creates rebellion or burnout.',
  4: 'Clear boundaries enable progress. Define what is allowed and what is not, then follow it.',
  5: 'Good limits create trust. When standards are consistent, people and systems relax.',
  6: 'Excessively harsh limitation breaks the container. Rebalance so the structure remains livable.'
};

HEXAGRAM_DATA[60].unchangingAdvice =
  'Limitation increases power by reducing waste. When boundaries are proportional and consistent, the system becomes reliable and freedom grows within it.';


// HEXAGRAM 61 — Zhong Fu / Inner Truth
HEXAGRAM_DATA[61].advice =
  'Inner truth is alignment between what you feel, what you know, and what you do. This phase rewards sincerity, clean communication, and integrity in relationships and decisions. Don’t rely on cleverness—rely on coherence. Speak simply, listen deeply, and let your actions prove your intent. Inner truth has persuasive power because it reduces distortion. When you are aligned, others sense it and trust increases.';

HEXAGRAM_DATA[61].lineAdvice = {
  1: 'Begin with honesty toward yourself. If your motives are mixed, clean them before you speak.',
  2: 'Sincere communication builds bridges. Say less, but make it true.',
  3: 'If doubt arises, don’t cover it with performance. Return to alignment and clarify the real issue.',
  4: 'Consistency proves sincerity. Let your actions match your words over time.',
  5: 'Inner truth carries influence without force. When you are coherent, persuasion becomes natural.',
  6: 'If you become rigid or self-righteous, you lose inner truth. Stay humble and keep listening.'
};

HEXAGRAM_DATA[61].unchangingAdvice =
  'Inner truth is stable power. When your inner state and outer actions match, relationships clarify and decisions become clean.';


// HEXAGRAM 62 — Xiao Guo / Small Exceeding
HEXAGRAM_DATA[62].advice =
  'This is not the time for big moves. Success comes through careful attention to small things, modest action, and staying within safe limits. Overreaching creates avoidable errors and public missteps. Keep your head down, handle details, and protect stability. When conditions are delicate, precision beats ambition. Small exceeding means doing slightly more care and slightly less ego.';

HEXAGRAM_DATA[62].lineAdvice = {
  1: 'Start with caution. In delicate conditions, a small mistake becomes a big problem.',
  2: 'Keep actions modest and precise. Let correctness, not scale, be your advantage.',
  3: 'Avoid bold gestures. Overreach invites embarrassment or loss.',
  4: 'Act with careful timing. Small, correct steps maintain stability.',
  5: 'Support what is necessary without taking over. Quiet competence is the win here.',
  6: 'If you push too far, you fall. Return immediately to proportion and restraint.'
};

HEXAGRAM_DATA[62].unchangingAdvice =
  'Small exceeding favors precision and humility. When you stay modest and detail-focused, you move safely through delicate conditions.';


// HEXAGRAM 63 — Ji Ji / After Completion
HEXAGRAM_DATA[63].advice =
  'Things are in order, but the danger is complacency. After completion, stability requires maintenance, attention, and continuous correction. Small errors now can unravel a finished system because everything is interconnected. Treat this as a “keep it working” phase: monitor, refine, and prevent drift. Don’t introduce unnecessary change, but don’t ignore early warning signs either. Completion is fragile unless maintained.';

HEXAGRAM_DATA[63].lineAdvice = {
  1: 'Begin with vigilance. Early stability can hide small faults that grow quietly.',
  2: 'Maintain routines and checks. Prevention is easier than repair.',
  3: 'If you get careless, things unravel. Keep discipline even when it feels unnecessary.',
  4: 'Watch transitions and edges. Breakdowns often happen at handoffs and small cracks.',
  5: 'Balanced stewardship preserves completion. Small corrections keep the whole stable.',
  6: 'If you assume it’s “done,” it starts failing. Return to maintenance and re-secure the system.'
};

HEXAGRAM_DATA[63].unchangingAdvice =
  'After completion is a maintenance test. When you keep attention on small corrections, stability lasts and completion becomes durable instead of temporary.';


// HEXAGRAM 64 — Wei Ji / Before Completion
HEXAGRAM_DATA[64].advice =
  'The goal is close, but not secured. This is a transition phase where impatience causes mistakes right at the threshold. Stay careful, verify details, and avoid celebrating early. Keep the process coherent: finish what must be finished, close loops, and confirm reality before you declare success. The final stretch demands the same discipline as the beginning. When you move carefully, completion arrives cleanly.';

HEXAGRAM_DATA[64].lineAdvice = {
  1: 'Begin with caution near the threshold. Small missteps now can undo large effort.',
  2: 'Keep your method steady. Don’t change strategy midstream just to relieve anxiety.',
  3: 'Rushing creates avoidable errors. Slow down and verify each step.',
  4: 'Crossing requires attention to details. Secure what is loose before moving forward.',
  5: 'Stay composed and realistic. The closer you are, the more precision matters.',
  6: 'Avoid premature triumph. Confirm completion in reality, then stabilize what you achieved.'
};

HEXAGRAM_DATA[64].unchangingAdvice =
  'Before completion rewards patience and verification. When you resist rushing at the end, you cross cleanly and the result holds.'



// HEXAGRAM 3 - Difficulty
// HEXAGRAM_DATA[3].advice = '';
// HEXAGRAM_DATA[3].lineAdvice = {
//   1: '',
//   2: '',
//   3: '',
//   4: '',
//   5: '',
//   6: ''
// };
// HEXAGRAM_DATA[3].unchangingAdvice = '';

// HEXAGRAM 4 - Ignorance
// HEXAGRAM_DATA[4].advice = '';
// HEXAGRAM_DATA[4].lineAdvice = {
//   1: '',
//   2: '',
//   3: '',
//   4: '',
//   5: '',
//   6: ''
// };
// HEXAGRAM_DATA[4].unchangingAdvice = '';

// HEXAGRAM 5 - Waiting
// HEXAGRAM_DATA[5].advice = '';
// HEXAGRAM_DATA[5].lineAdvice = {
//   1: '',
//   2: '',
//   3: '',
//   4: '',
//   5: '',
//   6: ''
// };
// HEXAGRAM_DATA[5].unchangingAdvice = '';

// HEXAGRAM 6 - Conflict
// HEXAGRAM_DATA[6].advice = '';
// HEXAGRAM_DATA[6].lineAdvice = {
//   1: '',
//   2: '',
//   3: '',
//   4: '',
//   5: '',
//   6: ''
// };
// HEXAGRAM_DATA[6].unchangingAdvice = '';

// HEXAGRAM 7 - Army
// HEXAGRAM_DATA[7].advice = '';
// HEXAGRAM_DATA[7].lineAdvice = {
//   1: '',
//   2: '',
//   3: '',
//   4: '',
//   5: '',
//   6: ''
// };
// HEXAGRAM_DATA[7].unchangingAdvice = '';

// HEXAGRAM 8 - Unity
// HEXAGRAM_DATA[8].advice = '';
// HEXAGRAM_DATA[8].lineAdvice = {
//   1: '',
//   2: '',
//   3: '',
//   4: '',
//   5: '',
//   6: ''
// };
// HEXAGRAM_DATA[8].unchangingAdvice = '';

// HEXAGRAM 9 - Maintaining
// HEXAGRAM_DATA[9].advice = '';
// HEXAGRAM_DATA[9].lineAdvice = {
//   1: '',
//   2: '',
//   3: '',
//   4: '',
//   5: '',
//   6: ''
// };
// HEXAGRAM_DATA[9].unchangingAdvice = '';

// HEXAGRAM 10 - Treading
// HEXAGRAM_DATA[10].advice = '';
// HEXAGRAM_DATA[10].lineAdvice = {
//   1: '',
//   2: '',
//   3: '',
//   4: '',
//   5: '',
//   6: ''
// };
// HEXAGRAM_DATA[10].unchangingAdvice = '';

// Continue this pattern for all 64 hexagrams...
// Simply uncomment and fill in the strings as you write each advice section.