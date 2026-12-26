/* All words live here. Each thing: art (emoji, or svg:name), and [en, es, he] names and sounds. */
(function (root) {
  const t = (id, art, names, sounds, plural) => ({ id, art, names, sounds: sounds || null, plural: !!plural });

  const things = {
    animals: [
      t('dog', '🐶', ['the dog', 'el perro', 'הכלב'], ['Woof woof!', '¡Guau guau!', 'הב הב!']),
      t('cat', '🐱', ['the cat', 'el gato', 'החתול'], ['Meow!', '¡Miau!', 'מיאו!']),
      t('cow', '🐮', ['the cow', 'la vaca', 'הפרה'], ['Moo!', '¡Muuu!', 'מוּ!']),
      t('duck', '🦆', ['the duck', 'el pato', 'הברווז'], ['Quack quack!', '¡Cuac cuac!', 'גע גע!']),
      t('frog', '🐸', ['the frog', 'la rana', 'הצפרדע'], ['Ribbit!', '¡Croac!', 'קוואק!']),
      t('lion', '🦁', ['the lion', 'el león', 'האריה'], ['Roar!', '¡Grrr!', 'ראאר!']),
      t('elephant', '🐘', ['the elephant', 'el elefante', 'הפיל']),
      t('bee', '🐝', ['the bee', 'la abeja', 'הדבורה'], ['Bzzz!', '¡Bzzz!', 'בזזז!'])
    ],
    vehicles: [
      t('car', '🚗', ['the car', 'el coche', 'המכונית'], ['Beep beep!', '¡Pi pi!', 'ביפ ביפ!']),
      t('bus', '🚌', ['the bus', 'el autobús', 'האוטובוס']),
      t('tractor', '🚜', ['the tractor', 'el tractor', 'הטרקטור']),
      t('firetruck', '🚒', ['the fire truck', 'el camión de bomberos', 'הכבאית'], ['Wee-oo, wee-oo!', '¡Uiu uiu!', 'וִיאוּ ויאו!']),
      t('digger', 'svg:digger', ['the digger', 'la excavadora', 'המחפרון']),
      t('dumptruck', 'svg:dumptruck', ['the dump truck', 'el camión volquete', 'המשאית']),
      t('mixer', 'svg:mixer', ['the cement mixer', 'la hormigonera', 'מערבל הבטון']),
      t('crane', '🏗️', ['the crane', 'la grúa', 'העגורן'])
    ],
    nature: [
      t('tree', '🌳', ['the tree', 'el árbol', 'העץ']),
      t('flower', '🌷', ['the flower', 'la flor', 'הפרח']),
      t('sun', '☀️', ['the sun', 'el sol', 'השמש']),
      t('moon', '🌙', ['the moon', 'la luna', 'הירח']),
      t('leaf', '🍃', ['the leaf', 'la hoja', 'העלה']),
      t('apple', '🍎', ['the apple', 'la manzana', 'התפוח']),
      t('cactus', '🌵', ['the cactus', 'el cactus', 'הקקטוס']),
      t('rainbow', '🌈', ['the rainbow', 'el arcoíris', 'הקשת'])
    ]
  };

  /* Body parts are spots on the bear's face. */
  const body = [
    t('eyes', null, ['the eyes', 'los ojos', 'העיניים'], null, true),
    t('nose', null, ['the nose', 'la nariz', 'האף']),
    t('mouth', null, ['the mouth', 'la boca', 'הפה']),
    t('ears', null, ['the ears', 'las orejas', 'האוזניים'], null, true)
  ];

  const ui = {
    en: { title: 'Little Explorer', language: 'Language', sound: 'Sound', breakAfter: 'Break after (minutes)', fullscreen: 'Full screen',
      byeTitle: 'All done. Bye bye!', byeTip: 'Time for real play: find a car, a leaf or a block together.', holdAgain: 'Grown-up: hold to play again',
      splash: 'Splash', find: 'Find it', build: 'Build', garden: 'Garden', road: 'Go & stop', face: 'My face',
      where: 'Where is {x}?', wherePlural: 'Where are {x}?', yes: 'Yes! {x}!', house: 'We built a house!', dig: 'Dig!', seed: 'A seed.', water: 'Water!', grow: 'It grew!',
      go: 'Go!', stop: 'Stop!', numbers: ['One', 'Two', 'Three', 'Four', 'Five', 'Six'] },
    es: { title: 'Pequeño Explorador', language: 'Idioma', sound: 'Sonido', breakAfter: 'Descanso a los (minutos)', fullscreen: 'Pantalla completa',
      byeTitle: 'Se acabó. ¡Adiós!', byeTip: 'A jugar de verdad: busquen juntos un coche, una hoja o un bloque.', holdAgain: 'Adulto: mantener para seguir',
      splash: 'Sorpresas', find: 'Encuentra', build: 'Construir', garden: 'Jardín', road: 'Avanza y para', face: 'Mi cara',
      where: '¿Dónde está {x}?', wherePlural: '¿Dónde están {x}?', yes: '¡Sí! ¡{x}!', house: '¡Hicimos una casa!', dig: '¡A cavar!', seed: 'Una semilla.', water: '¡Agua!', grow: '¡Creció!',
      go: '¡Vamos!', stop: '¡Para!', numbers: ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis'] },
    he: { title: 'החוקר הקטן', language: 'שפה', sound: 'צליל', breakAfter: 'הפסקה אחרי (דקות)', fullscreen: 'מסך מלא',
      byeTitle: 'סיימנו. ביי ביי!', byeTip: 'עכשיו משחקים באמת: מחפשים יחד מכונית, עלה או קובייה.', holdAgain: 'מבוגר: החזיקו כדי להמשיך',
      splash: 'הפתעות', find: 'איפה זה?', build: 'בונים', garden: 'גינה', road: 'סע ועצור', face: 'הפנים שלי',
      where: 'איפה {x}?', wherePlural: 'איפה {x}?', yes: 'כן! {x}!', house: 'בנינו בית!', dig: 'חופרים!', seed: 'זרע.', water: 'מים!', grow: 'זה גדל!',
      go: 'סע!', stop: 'עצור!', numbers: ['אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש', 'שש'] }
  };

  /* Shown to the grown-up on the menu. */
  const tips = {
    en: { splash: 'Press any key together. Name what appears and copy its sound.', find: 'Ask him to point at the screen, then click it together.', build: 'Count out loud. Then stack real blocks.', garden: 'Say “dig, seed, water, grow”. Then water a real plant.', road: 'Play it on the floor too: walk on “go”, freeze on “stop”.', face: 'After each one, touch your own nose, then his.' },
    es: { splash: 'Pulsen teclas juntos. Nombren lo que aparece e imiten su sonido.', find: 'Pídele que señale la pantalla y hagan clic juntos.', build: 'Cuenten en voz alta. Luego apilen bloques de verdad.', garden: 'Digan «cavar, semilla, agua, crece». Luego rieguen una planta.', road: 'Jueguen también en el suelo: caminar con «vamos», quietos con «para».', face: 'Después de cada una, tócate la nariz y luego la suya.' },
    he: { splash: 'לחצו יחד על מקשים. אמרו מה הופיע וחקו את הקול.', find: 'בקשו ממנו להצביע על המסך, ולחצו יחד.', build: 'ספרו בקול. אחר כך בנו מגדל מקוביות אמיתיות.', garden: 'אמרו "חופרים, זרע, מים, גדל". אחר כך השקו עציץ.', road: 'שחקו גם על הרצפה: הולכים ב"סע", קופאים ב"עצור".', face: 'אחרי כל איבר, געו באף שלכם ואז בשלו.' }
  };

  const LANGS = ['en', 'es', 'he'];
  const content = { LANGS, things, body, ui, tips };
  if (typeof module !== 'undefined') module.exports = content;
  else root.LE = Object.assign(root.LE || {}, { content });
})(typeof window !== 'undefined' ? window : globalThis);
