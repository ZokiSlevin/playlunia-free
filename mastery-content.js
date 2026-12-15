'use strict';
// Original, bilingual, local practice examples. Each game has three stages.
window.KWMasteryContent={
  "balloons": [
    {
      "q": [
        "Koliko je balona ukupno?",
        "How many balloons are there in total?"
      ],
      "visual": "🎈 🎈 🎈 + 🎈 🎈",
      "options": [
        [
          "4",
          "5",
          "6"
        ],
        [
          "4",
          "5",
          "6"
        ]
      ],
      "answer": 1,
      "hint": [
        "Prebroji obje skupine.",
        "Count both groups."
      ],
      "explain": [
        "3 + 2 = 5.",
        "3 + 2 = 5."
      ]
    },
    {
      "q": [
        "Koji broj nedostaje?",
        "Which number is missing?"
      ],
      "visual": "7 + ? = 12",
      "options": [
        [
          "3",
          "5",
          "6"
        ],
        [
          "3",
          "5",
          "6"
        ]
      ],
      "answer": 1,
      "hint": [
        "Počni od 7 i broji do 12.",
        "Start at 7 and count up to 12."
      ],
      "explain": [
        "12 − 7 = 5, zato 7 + 5 = 12.",
        "12 − 7 = 5, so 7 + 5 = 12."
      ]
    },
    {
      "q": [
        "Koliko je u svakoj od četiri jednake skupine?",
        "How many are in each of four equal groups?"
      ],
      "visual": "24 ÷ 4 = ?",
      "options": [
        [
          "4",
          "6",
          "8"
        ],
        [
          "4",
          "6",
          "8"
        ]
      ],
      "answer": 1,
      "hint": [
        "Traži broj koji pomnožen s 4 daje 24.",
        "Find the number that gives 24 when multiplied by 4."
      ],
      "explain": [
        "4 × 6 = 24, dakle svaka skupina ima 6.",
        "4 × 6 = 24, so each group contains 6."
      ]
    }
  ],
  "memory": [
    {
      "q": [
        "Pronađi isti simbol kao u uzorku.",
        "Find the symbol that matches the sample."
      ],
      "visual": "🐢",
      "options": [
        [
          "🐠",
          "🐢",
          "🦊"
        ],
        [
          "🐠",
          "🐢",
          "🦊"
        ]
      ],
      "answer": 1,
      "hint": [
        "Usporedi oblik i detalje.",
        "Compare the shape and details."
      ],
      "explain": [
        "Kornjača se povezuje s istom kornjačom.",
        "The turtle matches the same turtle."
      ]
    },
    {
      "q": [
        "Koja kartica pripada računu?",
        "Which card matches the calculation?"
      ],
      "visual": "3 + 4",
      "options": [
        [
          "6",
          "7",
          "8"
        ],
        [
          "6",
          "7",
          "8"
        ]
      ],
      "answer": 1,
      "hint": [
        "Prebroji 3 pa još 4.",
        "Count 3 and then 4 more."
      ],
      "explain": [
        "Par može biti račun i njegov rezultat: 7.",
        "A pair can be a calculation and its result: 7."
      ]
    },
    {
      "q": [
        "Koja riječ znači suprotno od IZNAD?",
        "Which word means the opposite of ABOVE?"
      ],
      "visual": "⬆",
      "options": [
        [
          "Ispod",
          "Iznad",
          "Pokraj"
        ],
        [
          "Below",
          "Above",
          "Beside"
        ]
      ],
      "answer": 0,
      "hint": [
        "Strelica pokazuje gore; traži suprotno.",
        "The arrow points up; look for the opposite."
      ],
      "explain": [
        "Iznad i ispod čine par suprotnosti.",
        "Above and below form a pair of opposites."
      ]
    }
  ],
  "maze": [
    {
      "q": [
        "Kojim korakom lisica dolazi do ključa?",
        "Which move takes the fox to the key?"
      ],
      "visual": "🦊 🗝️ ■",
      "options": [
        [
          "Lijevo",
          "Desno",
          "Dolje"
        ],
        [
          "Left",
          "Right",
          "Down"
        ]
      ],
      "answer": 1,
      "hint": [
        "Ključ je u susjednom polju.",
        "The key is in the neighboring cell."
      ],
      "explain": [
        "Pomakni se udesno za jedno polje.",
        "Move one square to the right."
      ]
    },
    {
      "q": [
        "Koji je siguran prvi korak do zvijezde? ■ je zid.",
        "What is the safe first move toward the star? ■ is a wall."
      ],
      "visual": "🦊 ■ ⭐\n· · ·",
      "options": [
        [
          "Desno",
          "Gore",
          "Dolje"
        ],
        [
          "Right",
          "Up",
          "Down"
        ]
      ],
      "answer": 2,
      "hint": [
        "Ne možeš proći kroz zid.",
        "You cannot walk through a wall."
      ],
      "explain": [
        "Idi dolje, zatim desno, desno i gore.",
        "Go down, then right, right and up."
      ]
    },
    {
      "q": [
        "Škrinja je zaključana. Što moraš učiniti prije otvaranja?",
        "The chest is locked. What must you do before opening it?"
      ],
      "visual": "🗝️ 1/2   🔒",
      "options": [
        [
          "Ponovno krenuti",
          "Pronaći preostali ključ",
          "Proći kroz zid"
        ],
        [
          "Restart",
          "Find the remaining key",
          "Walk through a wall"
        ]
      ],
      "answer": 1,
      "hint": [
        "Provjeri broj prikupljenih ključeva.",
        "Check how many keys you have collected."
      ],
      "explain": [
        "Nedostaje jedan ključ; tek nakon njega možeš otvoriti škrinju.",
        "One key is missing; collect it before opening the chest."
      ]
    }
  ],
  "puzzle": [
    {
      "q": [
        "Koji dio pripada gornjem desnom kutu?",
        "Which piece belongs in the upper-right corner?"
      ],
      "visual": "1 ?\n3 4",
      "options": [
        [
          "1",
          "2",
          "3"
        ],
        [
          "1",
          "2",
          "3"
        ]
      ],
      "answer": 1,
      "hint": [
        "Zamisli brojeve posložene po redovima.",
        "Imagine the numbers arranged in rows."
      ],
      "explain": [
        "Drugi dio pripada gornjem desnom kutu.",
        "Piece 2 belongs in the upper-right corner."
      ]
    },
    {
      "q": [
        "Koji okret usmjerava strelicu udesno?",
        "Which turn makes the arrow point right?"
      ],
      "visual": "↑  →  ?",
      "options": [
        [
          "90° udesno",
          "180°",
          "90° ulijevo"
        ],
        [
          "90° clockwise",
          "180°",
          "90° counterclockwise"
        ]
      ],
      "answer": 0,
      "hint": [
        "Zamisli četvrtinu punog kruga.",
        "Imagine a quarter of a full turn."
      ],
      "explain": [
        "Četvrtina kruga udesno iz smjera gore daje desno.",
        "A clockwise quarter-turn from up points right."
      ]
    },
    {
      "q": [
        "Koji par treba zamijeniti da redoslijed postane točan?",
        "Which pair must swap to restore the correct order?"
      ],
      "visual": "1 3 2 4",
      "options": [
        [
          "1 i 4",
          "2 i 3",
          "1 i 2"
        ],
        [
          "1 and 4",
          "2 and 3",
          "1 and 2"
        ]
      ],
      "answer": 1,
      "hint": [
        "Samo su dva srednja dijela zamijenjena.",
        "Only the two middle pieces are swapped."
      ],
      "explain": [
        "Zamjena 3 i 2 vraća redoslijed 1, 2, 3, 4.",
        "Swapping 3 and 2 restores 1, 2, 3, 4."
      ]
    }
  ],
  "math": [
    {
      "q": [
        "Koji je zbroj?",
        "What is the sum?"
      ],
      "visual": "8 + 7",
      "options": [
        [
          "14",
          "15",
          "16"
        ],
        [
          "14",
          "15",
          "16"
        ]
      ],
      "answer": 1,
      "hint": [
        "Dopuni 8 do 10, zatim dodaj ostatak.",
        "Make 10 from 8, then add the rest."
      ],
      "explain": [
        "8 + 2 + 5 = 15.",
        "8 + 2 + 5 = 15."
      ]
    },
    {
      "q": [
        "Koji je dio obojen?",
        "What fraction is colored?"
      ],
      "visual": "■ ■ □ □",
      "options": [
        [
          "1/4",
          "2/4",
          "3/4"
        ],
        [
          "1/4",
          "2/4",
          "3/4"
        ]
      ],
      "answer": 1,
      "hint": [
        "Broji obojene dijelove i sve dijelove.",
        "Count the filled parts and all the parts."
      ],
      "explain": [
        "Dva od četiri jednaka dijela su obojena: 2/4, odnosno polovica.",
        "Two of four equal parts are filled: 2/4, or one half."
      ]
    },
    {
      "q": [
        "Koliki je opseg pravokutnika sa stranicama 6 cm i 4 cm?",
        "What is the perimeter of a rectangle with sides 6 cm and 4 cm?"
      ],
      "visual": "▭  6 cm × 4 cm",
      "options": [
        [
          "10 cm",
          "20 cm",
          "24 cm"
        ],
        [
          "10 cm",
          "20 cm",
          "24 cm"
        ]
      ],
      "answer": 1,
      "hint": [
        "Zbroji sve četiri stranice.",
        "Add all four sides."
      ],
      "explain": [
        "6 + 4 + 6 + 4 = 20 cm. Površina je druga veličina.",
        "6 + 4 + 6 + 4 = 20 cm. Area is a different quantity."
      ]
    }
  ],
  "music": [
    {
      "q": [
        "Koja nota dolazi nakon RE u uzlaznoj ljestvici?",
        "Which note comes after RE in an ascending scale?"
      ],
      "visual": "DO RE ?",
      "options": [
        [
          "MI",
          "FA",
          "SOL"
        ],
        [
          "MI",
          "FA",
          "SOL"
        ]
      ],
      "answer": 0,
      "hint": [
        "Prisjeti se prva tri tona.",
        "Recall the first three notes."
      ],
      "explain": [
        "DO, RE, MI. Ljestvica ide redom.",
        "DO, RE, MI. The scale goes in order."
      ]
    },
    {
      "q": [
        "Koji uzorak ima četiri jednaka udarca?",
        "Which pattern contains four evenly spaced beats?"
      ],
      "visual": "● · ● · ● · ●",
      "options": [
        [
          "1–2–3–4",
          "1–2–4",
          "1–3–4"
        ],
        [
          "1–2–3–4",
          "1–2–4",
          "1–3–4"
        ]
      ],
      "answer": 0,
      "hint": [
        "Svaki udarac dolazi nakon istog razmaka.",
        "Each beat comes after the same interval."
      ],
      "explain": [
        "Četiri jednaka udarca brojiš 1, 2, 3, 4.",
        "Four even beats are counted 1, 2, 3, 4."
      ]
    },
    {
      "q": [
        "Koja nota nedostaje u nizu?",
        "Which note is missing from this sequence?"
      ],
      "visual": "FA SOL LA ? DO↑",
      "options": [
        [
          "RE",
          "SI",
          "MI"
        ],
        [
          "RE",
          "SI (TI)",
          "MI"
        ]
      ],
      "answer": 1,
      "hint": [
        "Nakon LA slijedi još jedna nota prije višeg DO.",
        "One note follows LA before the higher DO."
      ],
      "explain": [
        "FA, SOL, LA, SI, DO. SI je sedmi stupanj ljestvice.",
        "FA, SOL, LA, SI (TI), DO. SI is the seventh scale degree."
      ]
    }
  ],
  "words": [
    {
      "q": [
        "Odaberi hrvatsku riječ za ovu životinju.",
        "Choose the correctly spelled English word for this animal."
      ],
      "visual": "🐱",
      "options": [
        [
          "MAČKA",
          "MAKČA",
          "ČAKMA"
        ],
        [
          "CAT",
          "CTA",
          "ATC"
        ]
      ],
      "answer": 0,
      "hint": [
        "Prvo slovo je M.",
        "The first letter is C."
      ],
      "explain": [
        "MAČKA se piše M-A-Č-K-A.",
        "CAT is spelled C-A-T."
      ]
    },
    {
      "q": [
        "Koje slovo nedostaje u hrvatskoj riječi KU_A?",
        "Which letter is missing in the English word HOU_E?"
      ],
      "visual": "🏠 KU_A",
      "options": [
        [
          "Č",
          "Ć",
          "C"
        ],
        [
          "C",
          "S",
          "T"
        ]
      ],
      "answer": 1,
      "hint": [
        "Izgovori riječ polako: ku-ća.",
        "Say the word house slowly."
      ],
      "explain": [
        "Ispravno je KUĆA, sa slovom Ć.",
        "HOUSE is spelled with S."
      ],
      "visualEn": "🏠 HOU_E"
    },
    {
      "q": [
        "Koja hrvatska riječ označava suprotnost riječi VISOK?",
        "Which English word is the opposite of TALL?"
      ],
      "visual": "⬆ VISOK",
      "options": [
        [
          "ŠIROK",
          "NIZAK",
          "DUG"
        ],
        [
          "WIDE",
          "SHORT",
          "LONG"
        ]
      ],
      "answer": 1,
      "hint": [
        "Usporedi visinu dvaju predmeta.",
        "Compare the heights of two objects."
      ],
      "explain": [
        "VISOK i NIZAK su suprotnosti.",
        "TALL and SHORT are opposites when describing height."
      ],
      "visualEn": "⬆ TALL"
    }
  ],
  "world": [
    {
      "q": [
        "Koji je glavni grad Hrvatske?",
        "What is the capital of Croatia?"
      ],
      "visual": "🇭🇷",
      "options": [
        [
          "Split",
          "Zagreb",
          "Rijeka"
        ],
        [
          "Split",
          "Zagreb",
          "Rijeka"
        ]
      ],
      "answer": 1,
      "hint": [
        "Nalazi se uz rijeku Savu.",
        "It is situated by the River Sava."
      ],
      "explain": [
        "Zagreb je glavni grad Hrvatske.",
        "Zagreb is the capital of Croatia."
      ]
    },
    {
      "q": [
        "Koji zavičaj prepoznaješ po moru, otocima i obali?",
        "Which landscape features the sea, islands and coast?"
      ],
      "visual": "🌊 🏝️ ⛵",
      "options": [
        [
          "Gorski",
          "Nizinski",
          "Primorski"
        ],
        [
          "Mountainous",
          "Lowland",
          "Coastal"
        ]
      ],
      "answer": 2,
      "hint": [
        "Razmisli o Jadranskom moru.",
        "Think about the Adriatic Sea."
      ],
      "explain": [
        "Primorski zavičaj obuhvaća obalu i otoke.",
        "The coastal region includes the coast and islands."
      ]
    },
    {
      "q": [
        "Koji je kontinent dom Sahare?",
        "Which continent contains the Sahara?"
      ],
      "visual": "🏜️",
      "options": [
        [
          "Afrika",
          "Europa",
          "Australija"
        ],
        [
          "Africa",
          "Europe",
          "Australia"
        ]
      ],
      "answer": 0,
      "hint": [
        "Sahara se nalazi južno od Sredozemlja.",
        "The Sahara is south of the Mediterranean."
      ],
      "explain": [
        "Sahara je velika pustinja u sjevernoj Africi.",
        "The Sahara is a large desert in northern Africa."
      ]
    }
  ],
  "code": [
    {
      "q": [
        "Koja naredba vodi robota do zvijezde?",
        "Which command takes the robot to the star?"
      ],
      "visual": "🤖 ⭐",
      "options": [
        [
          "←",
          "→",
          "↓"
        ],
        [
          "←",
          "→",
          "↓"
        ]
      ],
      "answer": 1,
      "hint": [
        "Zvijezda je desno od robota.",
        "The star is to the robot's right."
      ],
      "explain": [
        "Jedna naredba → pomiče robota za jedno polje desno.",
        "One → command moves the robot one square right."
      ]
    },
    {
      "q": [
        "Koja petlja zamjenjuje tri naredbe udesno?",
        "Which loop replaces three right commands?"
      ],
      "visual": "→ → →",
      "options": [
        [
          "Ponovi 2 × →",
          "Ponovi 3 × →",
          "Ponovi 3 × ↑"
        ],
        [
          "Repeat 2 × →",
          "Repeat 3 × →",
          "Repeat 3 × ↑"
        ]
      ],
      "answer": 1,
      "hint": [
        "Broji jednake naredbe.",
        "Count the identical commands."
      ],
      "explain": [
        "Petlja ponovi istu naredbu tri puta.",
        "A loop repeats the same command three times."
      ]
    },
    {
      "q": [
        "Ako je desno zid, a uvjet glasi 'ako slobodno desno, inače dolje', kamo robot ide?",
        "If the right is blocked and the rule is 'if right is free, go right; otherwise go down', where does the robot go?"
      ],
      "visual": "🤖 ■\n· ·",
      "options": [
        [
          "Desno",
          "Dolje",
          "Gore"
        ],
        [
          "Right",
          "Down",
          "Up"
        ]
      ],
      "answer": 1,
      "hint": [
        "Prvi smjer nije slobodan.",
        "The first direction is blocked."
      ],
      "explain": [
        "Uvjet nije ispunjen pa se izvršava naredba inače: dolje.",
        "The condition is false, so the else command runs: down."
      ]
    }
  ],
  "english": [
    {
      "q": [
        "Koja je engleska riječ za jabuku?",
        "Which English word names this fruit?"
      ],
      "visual": "🍎",
      "options": [
        [
          "Pear",
          "Apple",
          "Orange"
        ],
        [
          "Pear",
          "Apple",
          "Orange"
        ]
      ],
      "answer": 1,
      "hint": [
        "Riječ počinje slovom A.",
        "The word starts with A."
      ],
      "explain": [
        "Apple znači jabuka.",
        "Apple means this fruit."
      ]
    },
    {
      "q": [
        "Dovrši englesku rečenicu.",
        "Complete the English sentence."
      ],
      "visual": "I ___ happy.",
      "options": [
        [
          "am",
          "is",
          "are"
        ],
        [
          "am",
          "is",
          "are"
        ]
      ],
      "answer": 0,
      "hint": [
        "Uz I koristi se poseban oblik glagola be.",
        "With I, use a specific form of be."
      ],
      "explain": [
        "I am happy. Uz I ide am.",
        "I am happy. Use am with I."
      ]
    },
    {
      "q": [
        "Koja je engleska množina riječi child?",
        "What is the English plural of child?"
      ],
      "visual": "🧒 → 🧒🧒",
      "options": [
        [
          "childs",
          "childes",
          "children"
        ],
        [
          "childs",
          "childes",
          "children"
        ]
      ],
      "answer": 2,
      "hint": [
        "Ovo je nepravilna množina.",
        "This is an irregular plural."
      ],
      "explain": [
        "Child postaje children, bez nastavka -s.",
        "Child becomes children, without an added -s."
      ]
    }
  ],
  "science": [
    {
      "q": [
        "Što će učiniti kockica leda na toplom mjestu?",
        "What will an ice cube do in a warm place?"
      ],
      "visual": "🧊 + ☀️",
      "options": [
        [
          "Otopiti se",
          "Narasti",
          "Pretvoriti se u kamen"
        ],
        [
          "Melt",
          "Grow",
          "Turn into stone"
        ]
      ],
      "answer": 0,
      "hint": [
        "Toplina mijenja agregatno stanje leda.",
        "Heat changes the state of ice."
      ],
      "explain": [
        "Led primanjem topline prelazi u tekuću vodu.",
        "Ice absorbs heat and melts into liquid water."
      ]
    },
    {
      "q": [
        "Što se događa sa sjenom kad mali izvor svjetlosti približimo neprozirnom predmetu, a zaslon ne pomičemo?",
        "What happens to the shadow when a small light moves closer to an opaque object while the screen stays fixed?"
      ],
      "visual": "🔦 → ● → ▯",
      "options": [
        [
          "Obično postaje veća",
          "Nestaje",
          "Uvijek postaje manja"
        ],
        [
          "Usually grows larger",
          "Disappears",
          "Always grows smaller"
        ]
      ],
      "answer": 0,
      "hint": [
        "Zamisli zrake koje se šire od izvora.",
        "Imagine rays spreading from the source."
      ],
      "explain": [
        "Bliži mali izvor svjetlosti daje veću sjenu na istom zaslonu.",
        "A closer small light source casts a larger shadow on the same screen."
      ]
    },
    {
      "q": [
        "Zašto se papir i kamen mogu različito ponašati pri padu kroz zrak?",
        "Why can paper and a stone fall differently through air?"
      ],
      "visual": "📄 ↓   🪨 ↓",
      "options": [
        [
          "Zbog otpora zraka",
          "Zbog boje",
          "Zbog zvuka"
        ],
        [
          "Air resistance",
          "Color",
          "Sound"
        ]
      ],
      "answer": 0,
      "hint": [
        "Usporedi njihove oblike i površine.",
        "Compare their shapes and surface areas."
      ],
      "explain": [
        "Otpor zraka utječe na pad. Bez zraka slobodno padaju s istim ubrzanjem.",
        "Air resistance affects falling. Without air, they fall freely with the same acceleration."
      ]
    }
  ],
  "nature": [
    {
      "q": [
        "Gdje živi dupin?",
        "Where does a dolphin live?"
      ],
      "visual": "🐬",
      "options": [
        [
          "U vodi",
          "U krošnji",
          "Pod zemljom"
        ],
        [
          "In water",
          "In a tree",
          "Underground"
        ]
      ],
      "answer": 0,
      "hint": [
        "Dupin pliva i izranja po zrak.",
        "A dolphin swims and surfaces for air."
      ],
      "explain": [
        "Dupini žive u vodi, ali kao sisavci dišu zrak.",
        "Dolphins live in water but breathe air as mammals."
      ]
    },
    {
      "q": [
        "Što biljka koristi iz Sunčeve svjetlosti za fotosintezu?",
        "What does a plant use from sunlight for photosynthesis?"
      ],
      "visual": "🌱 + ☀️",
      "options": [
        [
          "Svjetlosnu energiju",
          "Zvuk",
          "Vjetar"
        ],
        [
          "Light energy",
          "Sound",
          "Wind"
        ]
      ],
      "answer": 0,
      "hint": [
        "Sunce je izvor energije.",
        "The Sun is an energy source."
      ],
      "explain": [
        "Biljka koristi svjetlosnu energiju za stvaranje šećera iz vode i ugljikova dioksida.",
        "Plants use light energy to make sugars from water and carbon dioxide."
      ]
    },
    {
      "q": [
        "Koja životinja pripada skupini sisavaca?",
        "Which animal is a mammal?"
      ],
      "visual": "🐋 🐟 🐸",
      "options": [
        [
          "Kit",
          "Riba",
          "Žaba"
        ],
        [
          "Whale",
          "Fish",
          "Frog"
        ]
      ],
      "answer": 0,
      "hint": [
        "Sisavci hrane mladunce mlijekom.",
        "Mammals feed their young milk."
      ],
      "explain": [
        "Kit je sisavac; diše plućima i mladunce hrani mlijekom.",
        "A whale is a mammal; it breathes with lungs and feeds its young milk."
      ]
    }
  ],
  "trace": [
    {
      "q": [
        "Ako si na točki 1, kojom susjednom točkom nastavljaš crtu?",
        "If you are at point 1, which adjacent point continues the line?"
      ],
      "visual": "1 ─ 2 ─ 3",
      "options": [
        [
          "2",
          "3",
          "1"
        ],
        [
          "2",
          "3",
          "1"
        ]
      ],
      "answer": 0,
      "hint": [
        "Slijedi postojeći segment bez preskakanja.",
        "Follow an existing segment without skipping."
      ],
      "explain": [
        "Iz 1 prvo prijeđi u susjednu točku 2.",
        "From 1, first move to adjacent point 2."
      ]
    },
    {
      "q": [
        "Ako je segment 1–2 već iscrtan, koji novi segment možeš koristiti iz 2?",
        "If segment 1–2 is already drawn, which new segment can you use from 2?"
      ],
      "visual": "1 ═ 2 ─ 3",
      "options": [
        [
          "2–1",
          "2–3",
          "1–3"
        ],
        [
          "2–1",
          "2–3",
          "1–3"
        ]
      ],
      "answer": 1,
      "hint": [
        "Ne ponavljaj već iskorištenu crtu.",
        "Do not repeat a used line."
      ],
      "explain": [
        "Segment 2–3 još nije iskorišten.",
        "Segment 2–3 is unused."
      ]
    },
    {
      "q": [
        "Na lancu 1–2–3–4 gdje možeš krenuti da svaki segment prijeđeš jednom?",
        "On the chain 1–2–3–4, where can you start to use each segment exactly once?"
      ],
      "visual": "1 ─ 2 ─ 3 ─ 4",
      "options": [
        [
          "Na kraju (1 ili 4)",
          "Samo iz 2",
          "Samo iz 3"
        ],
        [
          "At an end (1 or 4)",
          "Only at 2",
          "Only at 3"
        ]
      ],
      "answer": 0,
      "hint": [
        "Unutarnje točke imaju dva susjedna segmenta.",
        "Interior points have two adjacent segments."
      ],
      "explain": [
        "Kreni s bilo kojeg kraja i prođi cijeli lanac.",
        "Start at either end and traverse the entire chain."
      ]
    }
  ],
  "blocks": [
    {
      "q": [
        "Koja naredba pomiče blok u lijevo?",
        "Which command moves a block left?"
      ],
      "visual": "□ □ ■ □",
      "options": [
        [
          "←",
          "↓",
          "↻"
        ],
        [
          "←",
          "↓",
          "↻"
        ]
      ],
      "answer": 0,
      "hint": [
        "Gledaj smjer strelice.",
        "Look at the arrow's direction."
      ],
      "explain": [
        "Lijeva strelica pomiče blok lijevo.",
        "The left arrow shifts the block left."
      ]
    },
    {
      "q": [
        "Što se događa kad je cijeli red popunjen?",
        "What happens when a complete row is filled?"
      ],
      "visual": "■ ■ ■ ■ ■",
      "options": [
        [
          "Red nestaje",
          "Svi blokovi nestaju",
          "Igra uvijek završava"
        ],
        [
          "The row clears",
          "Every block clears",
          "The game always ends"
        ]
      ],
      "answer": 0,
      "hint": [
        "Cilj je stvarati pune redove.",
        "The goal is to create complete rows."
      ],
      "explain": [
        "Puni red se uklanja, a blokovi iznad spuštaju se.",
        "A full row clears and the blocks above move down."
      ]
    },
    {
      "q": [
        "Kako okrenuti okomiti blok za popunjavanje vodoravne praznine?",
        "How do you turn a vertical block to fill a horizontal gap?"
      ],
      "visual": "■\n■\n■\n□ □ □",
      "options": [
        [
          "Pomak desno",
          "Rotacija",
          "Brzo spuštanje"
        ],
        [
          "Move right",
          "Rotate",
          "Hard drop"
        ]
      ],
      "answer": 1,
      "hint": [
        "Treba promijeniti orijentaciju, ne samo položaj.",
        "Change its orientation, not only its position."
      ],
      "explain": [
        "Rotacija pretvara okomitu liniju u vodoravnu.",
        "Rotation changes a vertical line into a horizontal line."
      ]
    }
  ],
  "robot": [
    {
      "q": [
        "Kako robot gura kutiju na cilj?",
        "How does the robot push the crate onto the goal?"
      ],
      "visual": "🤖 📦 ★",
      "options": [
        [
          "→",
          "←",
          "↑"
        ],
        [
          "→",
          "←",
          "↑"
        ]
      ],
      "answer": 0,
      "hint": [
        "Kutija se gura ispred robota.",
        "The crate is pushed ahead of the robot."
      ],
      "explain": [
        "Pomak desno gura kutiju na cilj.",
        "Moving right pushes the crate onto the goal."
      ]
    },
    {
      "q": [
        "Može li robot gurnuti kutiju ako je odmah iza nje zid?",
        "Can the robot push the crate if a wall is directly behind it?"
      ],
      "visual": "🤖 📦 ■",
      "options": [
        [
          "Da",
          "Ne",
          "Samo dvaput"
        ],
        [
          "Yes",
          "No",
          "Only twice"
        ]
      ],
      "answer": 1,
      "hint": [
        "Kutija treba slobodno mjesto ispred sebe.",
        "The crate needs a free space ahead."
      ],
      "explain": [
        "Zid blokira pomicanje kutije.",
        "The wall blocks the crate's movement."
      ]
    },
    {
      "q": [
        "Kutija je uz zid; kako izbjeći da završi u kutu bez cilja?",
        "A crate is beside a wall. How can you avoid getting it stuck in a non-goal corner?"
      ],
      "visual": "■ ■ ■ ■^■ · · ■^■ 📦 · ★^■ ■ ■ ■",
      "options": [
        [
          "Gurati dalje",
          "Planirati drugi put",
          "Odmah završiti"
        ],
        [
          "Keep pushing",
          "Plan a different path",
          "End immediately"
        ]
      ],
      "answer": 1,
      "hint": [
        "Kutije se guraju, ne vuku.",
        "Crates can be pushed, not pulled."
      ],
      "explain": [
        "Izbjegni kut iz kojeg kutiju poslije ne možeš izgurati.",
        "Avoid a corner from which the crate cannot later be pushed out."
      ]
    }
  ],
  "water": [
    {
      "q": [
        "Koji spoj vodi vodu ravno do cilja?",
        "Which pipe carries water straight to the target?"
      ],
      "visual": "💧 ? ⚑",
      "options": [
        [
          "┃",
          "━",
          "┗"
        ],
        [
          "┃",
          "━",
          "┗"
        ]
      ],
      "answer": 1,
      "hint": [
        "Izvor i cilj su u istom retku.",
        "The source and target are in the same row."
      ],
      "explain": [
        "Vodoravna cijev ━ spaja lijevi i desni otvor.",
        "A horizontal pipe ━ connects the left and right openings."
      ]
    },
    {
      "q": [
        "Koji spoj povezuje ulaz odozgo s izlazom desno?",
        "Which pipe connects the top inlet to the right outlet?"
      ],
      "visual": "↓\n? →",
      "options": [
        [
          "┗",
          "┓",
          "━"
        ],
        [
          "┗",
          "┓",
          "━"
        ]
      ],
      "answer": 0,
      "hint": [
        "Traži kut s otvorima gore i desno.",
        "Look for openings at the top and right."
      ],
      "explain": [
        "┗ ima otvor gore i desno.",
        "┗ opens upward and to the right."
      ]
    },
    {
      "q": [
        "Zašto voda curi iz spojene cijevi?",
        "Why does water leak from a connected pipe?"
      ],
      "visual": "💧 ━ ━ ·",
      "options": [
        [
          "Otvor nema susjedni spoj",
          "Cijev je plava",
          "Cilj je zastavica"
        ],
        [
          "An opening has no matching neighbor",
          "The pipe is blue",
          "The target is a flag"
        ]
      ],
      "answer": 0,
      "hint": [
        "Provjeri oba kraja svake povezane cijevi.",
        "Check both ends of each connected pipe."
      ],
      "explain": [
        "Svaki otvor u mreži s vodom mora imati odgovarajući susjedni spoj.",
        "Each opening in the flowing network needs a matching adjacent connection."
      ]
    }
  ],
  "nonogram": [
    {
      "q": [
        "Koji redak odgovara tragu 3?",
        "Which row matches clue 3?"
      ],
      "visual": "3",
      "options": [
        [
          "■ ■ ■ □",
          "■ □ ■ ■",
          "■ ■ □ □"
        ],
        [
          "■ ■ ■ □",
          "■ □ ■ ■",
          "■ ■ □ □"
        ]
      ],
      "answer": 0,
      "hint": [
        "Tri obojena polja moraju biti susjedna.",
        "Three filled cells must be consecutive."
      ],
      "explain": [
        "Tri uzastopna obojena polja odgovaraju jednoj skupini od 3.",
        "Three consecutive filled cells form a single group of 3."
      ]
    },
    {
      "q": [
        "Koji redak odgovara tragu 1, 1?",
        "Which row matches clue 1, 1?"
      ],
      "visual": "1 1",
      "options": [
        [
          "■ ■ □",
          "■ □ ■",
          "□ □ ■"
        ],
        [
          "■ ■ □",
          "■ □ ■",
          "□ □ ■"
        ]
      ],
      "answer": 1,
      "hint": [
        "Dvije skupine razdvaja prazno polje.",
        "Two groups need an empty cell between them."
      ],
      "explain": [
        "■ □ ■ ima dvije odvojene skupine po jedno polje.",
        "■ □ ■ has two separate groups of one cell."
      ]
    },
    {
      "q": [
        "Ako je redak dug 5 i trag glasi 2, 2, gdje mora biti prazno polje?",
        "If a row is 5 cells long and the clue is 2, 2, where must the empty cell be?"
      ],
      "visual": "1 2 3 4 5",
      "options": [
        [
          "Na prvom",
          "Na trećem",
          "Na petom"
        ],
        [
          "First",
          "Third",
          "Fifth"
        ]
      ],
      "answer": 1,
      "hint": [
        "Dvije dvojke zauzimaju 4 polja, uz jedan razmak.",
        "The two groups occupy 4 cells with one gap."
      ],
      "explain": [
        "Jedini raspored je ■ ■ □ ■ ■; treće polje je prazno.",
        "The only arrangement is ■ ■ □ ■ ■; the third cell is empty."
      ]
    }
  ],
  "lights": [
    {
      "q": [
        "Koji simbol označava upaljenu zvijezdu?",
        "Which symbol shows a lit star?"
      ],
      "visual": "★ ☆",
      "options": [
        [
          "★",
          "☆",
          "×"
        ],
        [
          "★",
          "☆",
          "×"
        ]
      ],
      "answer": 0,
      "hint": [
        "Upaljena zvijezda ima punu unutrašnjost.",
        "The lit star is filled."
      ],
      "explain": [
        "★ je upaljena, ☆ je ugašena.",
        "★ is lit, ☆ is off."
      ]
    },
    {
      "q": [
        "Koliko se zvijezda promijeni kada dodirneš sredinu prazne mreže 3 × 3, bez zaključanih polja?",
        "How many stars change when you tap the center of a 3 × 3 grid with no locked cells?"
      ],
      "visual": "☆ ☆ ☆\n☆ ◎ ☆\n☆ ☆ ☆",
      "options": [
        [
          "3",
          "5",
          "9"
        ],
        [
          "3",
          "5",
          "9"
        ]
      ],
      "answer": 1,
      "hint": [
        "Mijenja se križ: sredina i četiri susjeda.",
        "The cross changes: center and four neighbors."
      ],
      "explain": [
        "Mijenja se ukupno 5 zvijezda, bez dijagonala.",
        "A total of 5 stars change, not the diagonals."
      ]
    },
    {
      "q": [
        "Što se dogodi ako isti dopušteni prekidač pritisneš dvaput?",
        "What happens if you tap the same allowed switch twice?"
      ],
      "visual": "★ → ☆ → ?",
      "options": [
        [
          "Sve ostane ugašeno",
          "Vrati se početna kombinacija",
          "Promijene se dijagonale"
        ],
        [
          "Everything stays off",
          "The initial pattern returns",
          "Diagonals change"
        ]
      ],
      "answer": 1,
      "hint": [
        "Svaki dodir obrne ista stanja.",
        "Each tap toggles the same states."
      ],
      "explain": [
        "Dvostruko obrtanje vraća sve pogođene zvijezde u početno stanje.",
        "Toggling twice returns every affected star to its initial state."
      ]
    }
  ],
  "crystal": [
    {
      "q": [
        "Što treba učiniti da zraka dođe do kristala?",
        "What should you do to guide the beam to the crystal?"
      ],
      "visual": "→ ◇\n  💎",
      "options": [
        [
          "Okrenuti zrcalo",
          "Ugasiti zaslon",
          "Pomicati kristal"
        ],
        [
          "Rotate the mirror",
          "Turn off the screen",
          "Move the crystal"
        ]
      ],
      "answer": 0,
      "hint": [
        "Zrcalo mijenja smjer zrake.",
        "A mirror changes the direction of the beam."
      ],
      "explain": [
        "Odgovarajućim okretom zrcala usmjeravaš zraku prema cilju.",
        "Rotate the mirror appropriately to direct the beam toward the target."
      ]
    },
    {
      "q": [
        "Zraka putuje udesno i udara u zrcalo / . Kamo se odbija?",
        "A ray travels right and hits a / mirror. Where does it reflect?"
      ],
      "visual": "→ /",
      "options": [
        [
          "Gore",
          "Dolje",
          "Natrag"
        ],
        [
          "Up",
          "Down",
          "Back"
        ]
      ],
      "answer": 0,
      "hint": [
        "Zamisli dijagonalno zrcalo i pravi kut između smjerova.",
        "Imagine the diagonal mirror and a right angle between directions."
      ],
      "explain": [
        "Zrcalo / preusmjerava desnu zraku prema gore.",
        "A / mirror reflects a rightward ray upward."
      ]
    },
    {
      "q": [
        "Zraka ide udesno, / je šalje gore, zatim nailazi na zrcalo \\. Kamo ide dalje?",
        "A ray goes right, / sends it up, then it hits a \\ mirror. Where does it go next?"
      ],
      "visual": "→ / ↑ \\",
      "options": [
        [
          "Lijevo",
          "Desno",
          "Dolje"
        ],
        [
          "Left",
          "Right",
          "Down"
        ]
      ],
      "answer": 0,
      "hint": [
        "Prati svaki odraz posebno.",
        "Follow each reflection separately."
      ],
      "explain": [
        "Zrcalo \\ preusmjerava zraku koja ide gore ulijevo.",
        "A \\ mirror reflects an upward ray to the left."
      ]
    }
  ],
  "sudoku": [
    {
      "q": [
        "Koji broj nedostaje u retku sudoku 4 × 4?",
        "Which number is missing from this 4 × 4 Sudoku row?"
      ],
      "visual": "1 2 □ 4",
      "options": [
        [
          "1",
          "3",
          "4"
        ],
        [
          "1",
          "3",
          "4"
        ]
      ],
      "answer": 1,
      "hint": [
        "Svaki broj od 1 do 4 mora se pojaviti jednom.",
        "Each number from 1 to 4 appears once."
      ],
      "explain": [
        "Nedostaje broj 3.",
        "The missing number is 3."
      ]
    },
    {
      "q": [
        "Koji broj nedostaje u bloku 2 × 2?",
        "Which number is missing from the 2 × 2 block?"
      ],
      "visual": "1 4\n□ 2",
      "options": [
        [
          "2",
          "3",
          "4"
        ],
        [
          "2",
          "3",
          "4"
        ]
      ],
      "answer": 1,
      "hint": [
        "Provjeri sva četiri polja bloka.",
        "Check all four cells of the block."
      ],
      "explain": [
        "Blok već sadrži 1, 2, 4; nedostaje 3.",
        "The block contains 1, 2 and 4; 3 is missing."
      ]
    },
    {
      "q": [
        "U praznom polju sudoku 9 × 9 mogu biti samo 2 ili 7. U njegovu stupcu već je 2. Koji broj upisuješ?",
        "Only 2 or 7 can fit this 9 × 9 Sudoku cell. Its column already contains 2. What number do you enter?"
      ],
      "visual": "{2, 7} → ?",
      "options": [
        [
          "2",
          "7",
          "9"
        ],
        [
          "2",
          "7",
          "9"
        ]
      ],
      "answer": 1,
      "hint": [
        "Broj se ne smije ponavljati u stupcu.",
        "A number cannot repeat in a column."
      ],
      "explain": [
        "Dvojka je isključena, pa ostaje 7 (uz pretpostavku da ostala pravila vrijede).",
        "2 is excluded, leaving 7 (assuming the other rules are satisfied)."
      ]
    }
  ],
  "traffic": [
    {
      "q": [
        "Kako se može pomicati vodoravni automobil?",
        "How can a horizontal car move?"
      ],
      "visual": "🚗 ↔",
      "options": [
        [
          "Lijevo i desno",
          "Gore i dolje",
          "Dijagonalno"
        ],
        [
          "Left and right",
          "Up and down",
          "Diagonally"
        ]
      ],
      "answer": 0,
      "hint": [
        "Vozilo ostaje u svojoj traci.",
        "A vehicle stays in its own lane."
      ],
      "explain": [
        "Vodoravno vozilo klizi lijevo ili desno.",
        "A horizontal vehicle slides left or right."
      ]
    },
    {
      "q": [
        "Crveni auto ne može do izlaza. Što najprije trebaš učiniti?",
        "The red car cannot reach the exit. What should you do first?"
      ],
      "visual": "🚗 ■ →",
      "options": [
        [
          "Pomaknuti prepreku ako ima prostora",
          "Proći kroz prepreku",
          "Okrenuti auto"
        ],
        [
          "Move the obstacle if space allows",
          "Pass through the obstacle",
          "Rotate the car"
        ]
      ],
      "answer": 0,
      "hint": [
        "Vozila se ne mogu preklapati.",
        "Vehicles cannot overlap."
      ],
      "explain": [
        "Oslobodi prostor pomicanjem prepreke u njezinu smjeru.",
        "Free space by sliding the obstruction along its own axis."
      ]
    },
    {
      "q": [
        "Ako okomito vozilo blokira red izlaza i ima slobodno polje iznad, koji potez može pomoći?",
        "If a vertical car blocks the exit row and has a free cell above, which move can help?"
      ],
      "visual": "·\n🚙\n🚗 →",
      "options": [
        [
          "Gore",
          "Desno",
          "Rotiraj"
        ],
        [
          "Up",
          "Right",
          "Rotate"
        ]
      ],
      "answer": 0,
      "hint": [
        "Vozilo se može pomicati samo po svojoj osi.",
        "The vehicle can only move along its own axis."
      ],
      "explain": [
        "Pomak gore može osloboditi red izlaza.",
        "An upward move can clear the exit row."
      ]
    }
  ],
  "tangram": [
    {
      "q": [
        "Koji geometrijski lik ima tri stranice?",
        "Which geometric shape has three sides?"
      ],
      "visual": "△ □ ○",
      "options": [
        [
          "Trokut",
          "Kvadrat",
          "Krug"
        ],
        [
          "Triangle",
          "Square",
          "Circle"
        ]
      ],
      "answer": 0,
      "hint": [
        "Prebroji ravne stranice.",
        "Count the straight sides."
      ],
      "explain": [
        "Trokut ima tri stranice i tri vrha.",
        "A triangle has three sides and three vertices."
      ]
    },
    {
      "q": [
        "Što se mijenja kad dio zakreneš za 90°?",
        "What changes when a piece is rotated 90°?"
      ],
      "visual": "▲ → ▶",
      "options": [
        [
          "Orijentacija",
          "Broj stranica",
          "Površina"
        ],
        [
          "Orientation",
          "Number of sides",
          "Area"
        ]
      ],
      "answer": 0,
      "hint": [
        "Lik ostaje iste veličine i oblika.",
        "The shape stays the same size and form."
      ],
      "explain": [
        "Rotacija mijenja smjer, ali ne mijenja površinu ni oblik.",
        "Rotation changes direction, not area or shape."
      ]
    },
    {
      "q": [
        "Dva dijela zajedno pokrivaju obris bez preklapanja. Što vrijedi za njihovu ukupnu površinu?",
        "Two pieces cover an outline without overlap. What is true of their total area?"
      ],
      "visual": "◢ + ◤ = ■",
      "options": [
        [
          "Jednaka je površini obrisa",
          "Uvijek je dvostruko veća",
          "Uvijek je nula"
        ],
        [
          "It equals the outline's area",
          "It is always twice as large",
          "It is always zero"
        ]
      ],
      "answer": 0,
      "hint": [
        "Zbroji dijelove koji pokrivaju cijelu figuru.",
        "Add the pieces covering the complete figure."
      ],
      "explain": [
        "Površine dijelova bez preklapanja zbrajaju se u površinu cjeline.",
        "The non-overlapping areas add up to the whole area."
      ]
    }
  ],
  "marble": [
    {
      "q": [
        "U kojem smjeru kuglica prirodno pada?",
        "In which direction does a marble naturally fall?"
      ],
      "visual": "●\n? ",
      "options": [
        [
          "Gore",
          "Dolje",
          "Uvis bez sile"
        ],
        [
          "Up",
          "Down",
          "Upward without a force"
        ]
      ],
      "answer": 1,
      "hint": [
        "Gravitacija privlači kuglicu prema dolje.",
        "Gravity pulls the marble downward."
      ],
      "explain": [
        "Kuglica pada prema dolje pod utjecajem gravitacije.",
        "The marble falls downward due to gravity."
      ]
    },
    {
      "q": [
        "Ako želiš usmjeriti kuglicu prema lijevom izlazu, koju rampu odabireš?",
        "Which ramp directs a falling marble toward the left exit?"
      ],
      "visual": "●\n?\n← ⚑",
      "options": [
        [
          "Rampa ulijevo",
          "Rampa udesno",
          "Zatvoren prolaz"
        ],
        [
          "Left ramp",
          "Right ramp",
          "Blocked route"
        ]
      ],
      "answer": 0,
      "hint": [
        "Prati smjer u kojem će kuglica skrenuti.",
        "Follow the direction the marble will turn."
      ],
      "explain": [
        "Rampa ulijevo vodi kuglicu prema lijevoj strani.",
        "A left ramp directs the marble toward the left side."
      ]
    },
    {
      "q": [
        "Kuglica mora skupiti kristal prije cilja. Koji plan je ispravan?",
        "The marble must collect a gem before the goal. Which plan is correct?"
      ],
      "visual": "● → 💎 → ⚑",
      "options": [
        [
          "Prvo cilj pa kristal",
          "Prvo kristal pa cilj",
          "Preskočiti kristal"
        ],
        [
          "Goal then gem",
          "Gem then goal",
          "Skip the gem"
        ]
      ],
      "answer": 1,
      "hint": [
        "Prati redoslijed ciljeva od izvora.",
        "Follow the order of targets from the start."
      ],
      "explain": [
        "Staza prvo prolazi kroz kristal, zatim kroz cilj.",
        "The route passes through the gem before the goal."
      ]
    }
  ],
  "detective": [
    {
      "q": [
        "Trag kaže da osoba nosi crveni šešir. Koji šešir odgovara?",
        "The clue says the person wears a red hat. Which hat matches?"
      ],
      "visual": "🎩 🔎",
      "options": [
        [
          "Crveni",
          "Plavi",
          "Zeleni"
        ],
        [
          "Red",
          "Blue",
          "Green"
        ]
      ],
      "answer": 0,
      "hint": [
        "Traži istu boju navedenu u tragu.",
        "Look for the color named in the clue."
      ],
      "explain": [
        "Crveni šešir odgovara tragu.",
        "The red hat matches the clue."
      ]
    },
    {
      "q": [
        "Tragovi: plava torba i naočale. Koja osoba odgovara obama?",
        "Clues: a blue bag and glasses. Which person matches both?"
      ],
      "visual": "🎒 + 👓",
      "options": [
        [
          "Ana: plava torba, bez naočala",
          "Luka: plava torba, naočale",
          "Ema: crvena torba, naočale"
        ],
        [
          "Ana: blue bag, no glasses",
          "Luka: blue bag, glasses",
          "Ema: red bag, glasses"
        ]
      ],
      "answer": 1,
      "hint": [
        "Usporedi oba uvjeta zajedno.",
        "Compare both conditions together."
      ],
      "explain": [
        "Samo Luka zadovoljava oba uvjeta.",
        "Only Luka satisfies both conditions."
      ]
    },
    {
      "q": [
        "Dva osumnjičenika odgovaraju svim trenutačnim tragovima. Što je najbolje učiniti?",
        "Two suspects match all current clues. What is the best next step?"
      ],
      "visual": "🔎 ?",
      "options": [
        [
          "Nasumično odabrati",
          "Pronaći dodatni dokaz",
          "Zanemariti sve tragove"
        ],
        [
          "Choose at random",
          "Find more evidence",
          "Ignore all clues"
        ]
      ],
      "answer": 1,
      "hint": [
        "Još nema dovoljno podataka za jedinstveno rješenje.",
        "There is not enough information for a unique answer yet."
      ],
      "explain": [
        "Dodatni dokaz može razlikovati osobe; ne treba pogađati bez osnove.",
        "Another clue can distinguish them; do not guess without evidence."
      ]
    }
  ]
};
