export const flavors = [
  {
    name: 'Sweetheart Noir',
    type: 'Chocolate',
    description: 'Cocoa cake · chocolate mousse · brigadeiro swirl',
    price: 'WST $8.50',
    tag: 'Best seller',
    delay: '',
    layers: [
      { bottom: '0', height: '24%', background: 'linear-gradient(180deg,#4a2810,#361c09)' },
      { bottom: '24%', height: '22%', background: 'linear-gradient(180deg,#6b3c1b,#57351d)' },
      { bottom: '46%', height: '22%', background: 'linear-gradient(180deg,#3f2410,#2e190b)' },
      { bottom: '68%', height: '22%', background: 'linear-gradient(180deg,#7a4a24,#5a3417)' },
    ],
    swirl: 'radial-gradient(closest-side at 50% 100%,#6b3c1b,#3a2110 80%)',
  },
  {
    name: 'Velvet Cloud',
    type: 'Vanilla',
    description: 'Vanilla sponge · chantilly cream · white choc shavings',
    price: 'WST $8.00',
    delay: 'd1',
    layers: [
      { bottom: '0', height: '26%', background: 'linear-gradient(180deg,#f2e0b8,#e8d2a0)' },
      { bottom: '26%', height: '24%', background: 'linear-gradient(180deg,#fdf4dd,#f4e7c6)' },
      { bottom: '50%', height: '22%', background: 'linear-gradient(180deg,#efd9a8,#e5cc96)' },
      { bottom: '72%', height: '20%', background: 'linear-gradient(180deg,#fff8e6,#f7ecd0)' },
    ],
    swirl: 'radial-gradient(closest-side at 50% 100%,#fdf4dd,#ecd9b4 80%)',
  },
  {
    name: 'Golden Hour',
    type: 'Caramel',
    description: 'Butter cake · dulce de leche · salted caramel drizzle',
    price: 'WST $9.00',
    tag: 'Signature',
    delay: 'd2',
    layers: [
      { bottom: '0', height: '24%', background: 'linear-gradient(180deg,#e8d2a0,#d9bd84)' },
      { bottom: '24%', height: '22%', background: 'linear-gradient(180deg,#c98a3e,#a96f2c)' },
      { bottom: '46%', height: '22%', background: 'linear-gradient(180deg,#f7e8c6,#eed9ab)' },
      { bottom: '68%', height: '22%', background: 'linear-gradient(180deg,#b97f36,#9c672a)' },
    ],
    swirl: 'radial-gradient(closest-side at 50% 100%,#d9a04e,#a96f2c 80%)',
  },
  {
    name: 'Midnight Crumble',
    type: 'Oreo',
    description: 'Dark cocoa cake · cookies & cream · crushed Oreo dust',
    price: 'WST $9.00',
    delay: 'd3',
    layers: [
      { bottom: '0', height: '24%', background: 'linear-gradient(180deg,#241209,#170a04)' },
      {
        bottom: '24%',
        height: '24%',
        background:
          'radial-gradient(4px 4px at 30% 50%,#241209 40%,transparent 46%), radial-gradient(3px 3px at 68% 40%,#170a04 40%,transparent 46%), linear-gradient(180deg,#fbf3e0,#f0e3c6)',
      },
      { bottom: '48%', height: '22%', background: 'linear-gradient(180deg,#2b1509,#1d0d05)' },
      {
        bottom: '70%',
        height: '22%',
        background:
          'radial-gradient(4px 4px at 60% 55%,#241209 40%,transparent 46%), linear-gradient(180deg,#fdf6e6,#f2e5c9)',
      },
    ],
    swirl: 'radial-gradient(closest-side at 50% 100%,#efe3c8,#c9b48c 80%)',
  },
  {
    name: 'Caramelo Kiss',
    type: 'Banana',
    description: 'Banana cake · vanilla cream · caramelized banana',
    price: 'WST $8.50',
    delay: 'd4',
    layers: [
      { bottom: '0', height: '24%', background: 'linear-gradient(180deg,#e9d493,#dbc178)' },
      { bottom: '24%', height: '22%', background: 'linear-gradient(180deg,#f9edcb,#f0dfb2)' },
      { bottom: '46%', height: '22%', background: 'linear-gradient(180deg,#d9a44e,#c08a3e)' },
      { bottom: '68%', height: '22%', background: 'linear-gradient(180deg,#f5e6bd,#ead693)' },
    ],
    swirl: 'radial-gradient(closest-side at 50% 100%,#f3e2ae,#d9bd84 80%)',
  },
]
