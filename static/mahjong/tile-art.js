// Original vector carvings. All marks use paths or Latin labels so tile faces
// remain readable on devices without Chinese or Mahjong fonts.
const ink = '#122e50', blue = '#2343a6', red = '#c62239', green = '#087050', gold = '#da9632';
const path = (d, fill = ink) => `<path fill="${fill}" d="${d}"/>`;
const line = (d, color = ink, width = 5) =>
  `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const disc = (x,y,r,color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const repeat = (count, draw) => Array.from({length: count}, (_,i) => draw(i)).join('');
const orbit = (count, motif) => repeat(count, i => `<g transform="rotate(${360*i/count})">${motif}</g>`);
const suitNames = ['Characters', 'Bamboo', 'Circles'];
const honors = ['East wind','South wind','West wind','North wind','Red dragon','Green dragon','White dragon'];
const bonuses = ['Plum','Orchid','Chrysanthemum','Bamboo','Spring','Summer','Autumn','Winter',
  'Cat','Mouse','Rooster','Centipede'];

export function tileName(k) {
  if (!Number.isInteger(k) || k < 0) return 'Face down';
  if (k < 27) return `${k % 9 + 1} ${suitNames[Math.floor(k/9)]}`;
  if (k < 34) return honors[k-27];
  return bonuses[k-34] + (k < 42 ? ` · ${k < 38 ? 'flower' : 'season'} ${(k-34)%4 + 1}` : '');
}

// Four good-luck animals double as the players' portraits.
const eyes = (x,y) => [-1,1].map(sign => {
  const cx = 50 + x*sign;
  return disc(cx,y,5.2,ink)+disc(cx+1,y-1.5,1.7,'white');
}).join('');

const animals = [
  path('M11 50 10 10Q12 6 36 24Q49 20 64 24Q87 7 90 10L89 50C101 105 -1 105 11 50', '#f6ab4d') +
  path('M16 18 29 27 17 39M84 18 71 27 83 39', '#e76a50') +
  path('M9 51 23 56 10 58M11 63 26 65 14 70M91 51 77 56 90 58M89 63 74 65 86 70M35 23 43 37 42 23 50 40 57 23 57 37 65 23', '#b9542c') +
  path('M14 72Q34 73 49 49Q68 73 86 72C75 95 25 95 14 72','#fff4d4') +
  eyes(18,51)+path('M44 61Q50 59 56 61L50 67Z')+line('M50 65Q46 74 40 69M50 65Q54 74 60 69',ink,2.5),
  [20,80].map(x => disc(x,32,20,'#778eab')+disc(x,32,15,'#ffad9c')).join('') +
  path('M12 61C17 7 83 7 88 61Q82 87 50 92Q18 87 12 61', '#93a9c5') +
  path('M12 60Q24 72 50 55Q76 72 88 60Q82 87 50 92Q18 87 12 60','#fff4d4') +
  line('M12 61Q18 87 50 92Q82 87 88 61','#6f86a5',3) +
  eyes(16,51)+disc(50,68,7,ink)+line('M36 70 4 66M64 70 96 66M36 75 8 79M64 75 92 79',ink,2.3),
  path('M36 40C5 27 14 3 36 17C36 0 62 0 63 19C83 8 91 30 66 40',red) +
  path('M14 57C12 15 88 15 86 57L94 70 82 69 85 83 68 76Q50 96 32 76L15 83 18 69 6 70Z','#f8d58c')+line('M14 57C12 15 88 15 86 57L94 70 82 69 85 83 68 76Q50 96 32 76L15 83 18 69 6 70Z','#a8622a',3) +
  disc(50,80,12,red)+eyes(15,49)+path('M32 64 50 53 68 64Q53 82 50 83Q47 82 32 64','#ed9b29')+
  line('M39 65Q50 69 61 65','#ca552d',2.7),
  // A curled, jointed body, drawn from the tail so each segment overlaps the last.
  line('M25 76 19 64M25 84 21 96M40 74 38 62M41 84 42 97M56 72 52 61M58 82 63 95M69 65 58 58M73 74 84 85M74 52 62 52M80 55 95 60M68 40 62 48M74 36 88 29',ink,3.6) +
  line('M17 82 5 76M17 84 6 92',gold,3) +
  [[24,80,8],[39,79,9.5],[55,76,10.5],[69,68,11],[75,54,11],[68,40,11]].map(([x,y,r],i) =>
    disc(x,y,r,'#a93228')+disc(x,y,r-2,i % 2 ? '#f6a04d' : '#f36d47')).join('') +
  line('M30 20Q28 6 15 5M48 18Q50 5 63 5',ink,3.6)+disc(15,5,4,gold)+disc(63,5,4,gold) +
  disc(39,34,23,'#a93228')+disc(39,34,20.5,'#f36d47')+path('M25 42Q39 33 53 42Q39 64 25 42','#ffe0a1') +
  `<g transform="translate(-11 -14)">${eyes(10,45)}${line('M45 59Q50 63 55 59',ink,2.5)}</g>`,
];
export function avatar(seat) {
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">${animals[seat]}</svg>`;
}

const numbers = [
  'M11 18 52 16', 'M16 7 47 6M10 28 54 27', 'M15 5 48 4M20 17 44 16M10 30 53 29',
  'M12 5 12 30M12 6 52 4 51 30M27 6Q29 17 20 22M36 6 36 19 45 19M12 30 50 29',
  'M15 5 49 4M30 5 24 29M18 15 42 14 41 29M10 30 54 29',
  'M29 3 35 8M11 14 53 12M25 19 14 30M39 19 50 29',
  'M11 16 52 10M29 4 28 25Q28 33 50 28L52 22',
  'M24 11Q22 23 11 30M32 5 37 6Q44 24 54 28',
  'M27 4Q28 22 12 31M14 13 42 11 40 26Q42 33 54 27L55 23',
];
function character(n) {
  return `<g transform="translate(9 9) scale(.92)">${line(numbers[n-1],blue,5.8)}</g>` +
    line('M12 47 60 45M26 42V50M46 42V50M21 54 52 53V65H21V54M21 60H51M36 54V79M14 85V71L58 69V85H53M25 80 47 78M45 75 49 81',red,4.4);
}

const winds = [
  'M11 29 60 27M19 39 54 37 53 56 19 58 19 39M20 48 53 46M36 20V80M35 57Q23 71 10 75M38 56Q52 70 62 72',
  'M12 28 60 26M36 20V38M14 80V40L59 38 58 79 52 78M26 45 30 50M46 44 42 50M24 55 48 54M24 65 48 64M36 55V76',
  'M11 25 62 23M14 78V40L59 39 58 78M29 25V42Q28 58 20 62M42 25V51Q42 57 52 55M14 74 58 73',
  'M26 25V77M12 46 26 44M10 72 25 62M42 22V68Q43 81 60 74L61 64M43 48 58 34',
  'M13 65V35L58 32V65M13 60 58 58M36 21V79',
  'M15 25H31Q26 38 9 46M12 33 19 38M37 21Q46 37 62 42M48 24 43 29M57 30 51 35M17 48 30 47 28 57 17 58 15 66 30 65 26 79 20 78M37 56 41 47 49 46 50 53 59 52M38 61 55 60Q52 72 35 80M40 66 60 79',
];
function honor(k) {
  if (k < 33) return line(winds[k-27], k === 31 ? red : k === 32 ? green : blue, k === 32 ? 4.4 : 5.6);
  return line('M14 24H58V83H14Z',blue,4) + line('M21 31H51V76H21Z',blue,2) +
    path('M21 31H30L21 40ZM51 31V40L42 31ZM21 76V67L30 76ZM51 76H42L51 67Z',blue);
}

const colors = {g:green, r:red, b:blue};
// Circles 2-9: [radius, colors, centres]. Arrangements clear the corner numeral.
const circles = [
  [14.5,'gb',[[36,29],[36,68]]],
  [11.6,'grb',[[24,28],[38,50],[54,73]]],
  [11.6,'gbbg',[[23,31],[53,31],[23,71],[53,71]]],
  [10.4,'gbrbg',[[22,29],[54,29],[38,50],[22,72],[54,72]]],
  [9.8,'ggrrrr',[[27,26],[49,26],[27,56],[49,56],[27,77],[49,77]]],
  [9,'gggrrrr',[[25.5,19],[42,27],[58.5,35],[28,57],[49,57],[28,78],[49,78]]],
  [9.2,'bbbbbbbb',[20,40,60,80].flatMap(y => [[27,y],[49,y]])],
  [8.5,'gggrrrbbb',[28,51,74].flatMap(y => [[19,y],[38,y],[57,y]])],
];
const ring = (x,y,r,color) =>
  disc(x,y,r,color)+disc(x,y,r*.62,'#faf5dc')+disc(x,y,r*.37,color);

// A jointed bamboo stick between two points, with a highlight down the middle.
function stick(x1,y1,x2,y2,color) {
  const length = Math.hypot(x2-x1,y2-y1);
  const angle = Math.atan2(y2-y1,x2-x1)*180/Math.PI - 90;
  const joints = [0,length/2,length].map(y => `M-1.8 ${y}H1.8`).join('');
  return `<g transform="translate(${x1} ${y1}) rotate(${angle})">${line(`M0 0V${length}`,color,8)}${line(joints,color,7.6)}${line(`M0 2V${length/2-3}M0 ${length/2+3}V${length-2}`,'#fffcee',1.2)}</g>`;
}
const upright = (x,y,length,color) => stick(x,y-length/2,x,y+length/2,color);
const row = (y,length,pattern) => [...pattern].map((c,i) => upright(21+17.5*i,y,length,colors[c])).join('');
const bamboos = [
  upright(36,28,25,green)+upright(36,67,25,green),
  upright(36,28,25,green)+upright(20,67,25,green)+upright(52,67,25,green),
  [28,67].map(y => upright(25,y,25,green)+upright(51,y,25,green)).join(''),
  [28,67].map(y => upright(22,y,25,green)+upright(54,y,25,green)).join('')+upright(38,47.5,25,red),
  row(33,21,'ggg')+row(70,21,'ggg'),
  upright(38.5,16,11,red)+row(44,14,'gbg')+row(72,14,'gbg'),
  // The traditional eight: a W mirrored by an M.
  [[19,25,19,46],[19,46,38,26],[38,26,57,46],[57,25,57,46],
    [19,61,19,82],[19,61,38,81],[38,81,57,61],[57,61,57,82]].map(ends => stick(...ends,green)).join(''),
  [28,52,76].map(y => row(y,11,'grg')).join(''),
];
const bird = path('M42 50Q56 62 63 88Q48 78 36 58Z',red)+line('M44 58 57 79','#fff9e7',1.5)+
  line('M9 69Q28 61 47 69M33 57V65M39 58V66',green,3)+path('M20 66Q10 72 11 84Q23 80 20 66M30 66Q27 77 35 84Q40 73 30 66',green)+
  line('M36 17Q37 8 46 7M40 19Q44 11 53 14',red,2.8)+path('M29 24 17 29 30 33Z',gold)+
  path('M28 25Q31 14 40 17Q48 21 46 33Q53 43 48 55Q39 63 31 53Q24 43 30 35Q27 31 28 25',red)+
  disc(36,25,3.6,'#fff9e7')+disc(35.5,25,2,ink)+
  path('M35 37Q49 29 65 33Q61 38 63 41Q57 43 58 48Q51 49 50 54Q37 52 35 37',blue)+
  line('M42 39 58 37M43 43 54 43M45 47 51 47','#fff9e7',1.5);

function suit(k) {
  const n = k % 9;
  if (k === 9) return bird;
  if (k === 18) return `<g transform="translate(36 49)">${disc(0,0,29,green)}${orbit(12,line('M0 14Q-10 25 0 25T0 14','#fdf5da',1.8))}${disc(0,0,14,'#fff7e3')}${disc(0,0,11,red)}${disc(0,0,5,'#fff7e3')}${disc(0,0,3,red)}</g>`;
  if (k < 18) return bamboos[n-1];
  const [r,pattern,centres] = circles[n-1];
  return centres.map(([x,y],i) => ring(x,y,r,colors[pattern[i]])).join('');
}

// Plum, orchid, chrysanthemum, bamboo, then spring, summer, autumn, winter.
const bonusNames = [
  'M1 7H10M5 1V22M5 8Q4 13 1 16M5 9 9 13M14 1 11 6M13 4H22M14 8H21L20 21H12ZM10 14H23',
  'M7 2 9 6M17 2 15 6M4 8H20M6 14H18M2 21H22',
  'M2 4H22M8 1V7M16 1V7M7 8Q5 12 2 14M6 10H21Q21 20 18 22L16 21M6 16H18M12 12V22M12 16 7 20M12 16 17 20',
  'M6 2Q5 7 1 11M4 7H11M7 7V22M16 2Q15 7 12 11M14 7H22M18 7V21Q18 23 15 22',
  'M4 4H20M5 8H19M2 12H22M12 1V12M11 12Q8 17 2 19M13 12Q17 17 22 19M8 16H16V23H8ZM8 19.5H16',
  'M3 2H21M12 2 11 5M7 5H17V14H7ZM7 8H17M7 11H17M10 14Q8 18 4 19M9 17H17Q13 22 4 23M9 18Q14 22 21 23',
  'M9 2 3 4M1 8H11M6 4V22M6 9Q4 14 1 16M6 10 10 14M17 3V11Q16 18 11 22M17 11Q18 18 23 22M13 7 14 11M22 6 20 11',
  'M9 1Q7 6 3 9M8 4H17Q13 12 2 15M8 7Q13 12 22 15M10 16 14 18M8 20 15 23',
];
const at = (x,y,art,scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
const blossom = orbit(5,disc(0,-6.6,5,red))+disc(0,0,4,'#fff4d1')+disc(0,0,2,gold);
const leaf = path('M0 0Q-9 -9 0 -21Q9 -9 0 0',green);
const turned = (x,y,angle,scale = 1) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${leaf}</g>`;
const plants = [
  line('M16 87Q28 74 34 62T57 33M33 65 15 52M43 49 60 56',green,3.4)+
    at(33,61,blossom,1.15)+at(54,38,blossom,.85)+at(15,49,blossom,.75)+at(59,60,blossom,.7),
  line('M35 88Q33 56 11 43M36 88Q36 52 46 32M37 88Q42 58 64 51M34 88Q26 70 8 68M38 88Q48 73 65 73',green,3.6)+
    line('M35 84Q30 62 27 52',green,2)+at(27,50,orbit(3,path('M0 0Q-7 -8 0 -13Q7 -8 0 0',red))+disc(0,0,2.5,gold)),
  line('M36 88V60',green,3.4)+turned(36,85,-62,1.15)+turned(36,85,62,1.15)+
    at(36,52,orbit(14,path('M0 0Q-5 -14 0 -21Q5 -14 0 0',red))+orbit(9,line('M0 -5V-11','#fff4d1',1.6))+disc(0,0,4.5,gold)),
  line('M36 88V33M21 88V50M52 88V56',blue,5)+line('M32 70H40M32 51H40M18 69H24M49 72H55','#fffcee',1.8)+
    [[36,50,-58],[36,50,-105],[36,46,60],[36,46,108],[21,64,-60],[52,68,55],[52,68,105]].map(([x,y,a]) => turned(x,y,a,.8)).join(''),
  // Spring peony, summer lotus, autumn maple, winter berries.
  line('M36 88V60',green,3.4)+turned(36,80,-60,1.3)+turned(36,80,60,1.3)+turned(24,50,-50)+turned(48,50,50)+
    at(36,55,orbit(6,disc(0,-10,7.2,red))+orbit(5,line('M-4 -7Q0 -12 4 -7','#fff4d1',1.6))+disc(0,0,4,gold)),
  line('M36 88V62',green,3.4)+path('M6 77Q20 66 36 79Q52 66 66 77Q52 90 36 82Q20 90 6 77',green)+
    path('M36 66Q12 66 9 46Q23 47 36 66M36 66Q60 66 63 46Q49 47 36 66',red)+
    path('M36 67Q17 53 23 36Q36 46 36 67M36 67Q55 53 49 36Q36 46 36 67','#e5556a')+path('M36 67Q24 49 36 31Q48 49 36 67',red),
  line('M35 60Q35 76 27 88',green,3.4)+turned(32,82,62,1.1)+
    path('M35 31 41 42 50 37 49 47 62 48 53 56 57 65 44 63 35 70 27 63 14 65 18 56 9 48 22 47 21 37 30 42Z',red)+
    line('M35 40V62M35 62 50 51M35 62 20 51','#fff4d1',1.5),
  line('M36 88V44',green,3.4)+[[-68,70],[68,70],[-48,54],[48,54],[0,48]].map(([a,y]) => turned(36,y,a,1.15)).join('')+
    disc(28,66,6.5,red)+disc(44,66,6.5,red)+disc(36,55,6.5,red)+[26,42].map(x => disc(x,64,1.6,'#fff4d1')).join('')+disc(34,53,1.6,'#fff4d1'),
];

function bonus(k) {
  if (k >= 42) return `<g transform="translate(3 13) scale(.66)">${animals[k-42]}</g>`;
  const flower = k < 38;
  return plants[k-34] + at(flower ? 4 : 46,5,line(bonusNames[k-34],flower ? blue : red,2.4),.92);
}
const orchid = orbit(6, line('M0 0Q-14 -14 0 -21Q14 -14 0 0','#bae5ec',1.7));
const back = line('M7 7H65V85H7Z','#bae5ec',1.4)+`<g transform="translate(36 46)">${orchid}</g>`;
const cache = new Map();
export function tile(kind) {
  const k = Number.isInteger(kind) && kind >= 0 && kind < 46 ? kind : -1;
  if (cache.has(k)) return cache.get(k);
  const art = k < 0 ? back : k < 9 ? character(k+1) : k < 27 ? suit(k) : k < 34 ? honor(k) : bonus(k);
  const label = k < 0 || k >= 42 ? '' : k < 27 ? k % 9 + 1 : k < 34 ? 'ESWNCFP'[k-27] : (k-34)%4 + 1;
  const color = k >= 18 && k < 27 || k >= 38 ? red : k >= 9 && k < 18 || k === 32 || k >= 34 ? blue : green;
  // Flowers are numbered on the right, seasons on the left.
  const place = k >= 34 && k < 38 ? 'x="69" text-anchor="end"' : 'x="3"';
  const html = `<span class="mj-tile${k < 0 ? ' mj-back' : ''}" role="img" aria-label="${tileName(k)}" title="${tileName(k)}"><svg viewBox="0 0 72 92" aria-hidden="true">${art}${label
    ? `<text ${place} y="19" fill="${color}" stroke="#fff9e7" stroke-width="3" paint-order="stroke" font-family="Arial,sans-serif" font-weight="900" font-size="20">${label}</text>`
    : ''}</svg></span>`;
  cache.set(k,html);
  return html;
}
