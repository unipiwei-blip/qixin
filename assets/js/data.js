/* QIXIN Stage Effects — Product catalogue data
   Source: QIXIN SFX 2026 catalogue. All specs transcribed from the original catalogue. */

const SITE = {
  brand: 'QIXIN',
  company: 'Guangzhou Qixin Stage Equipment Co., Ltd.',
  tagline: 'Stage Special Effects Equipment Manufacturer',
  description: 'QIXIN manufactures spark machines, flame projectors, CO2 jets, confetti machines, fog and haze machines, bubble & snow machines and stage consumables for live events, theatres and installations worldwide.',
  founded: '',
  email: '',
  phone: '',
  address: '',
  website: ''
};

const CATEGORIES = [
  { id: 'spark',   no: '01', name: 'Spark Machines',   cn: 'SPARK FX',     desc: 'Cold spark fountains, waterfall and rotating spark effects.', icon: 'spark' },
  { id: 'flame',   no: '02', name: 'Flame Projectors', cn: 'FLAME FX',     desc: 'Single to five-head flame projectors for outdoor and indoor shows.', icon: 'flame' },
  { id: 'co2',     no: '03', name: 'CO2 Jets & Guns',  cn: 'CO₂ FX',       desc: 'CO2 jet cannons, blasters and gas column guns.', icon: 'co2' },
  { id: 'confetti',no: '04', name: 'Confetti Machines',cn: 'CONFETTI FX',  desc: 'Confetti blasters, streamer launchers and paper blowers.', icon: 'confetti' },
  { id: 'fog',     no: '05', name: 'Fog & Haze',       cn: 'FOG FX',       desc: 'Dry ice, water mist, low fog, smoke and haze machines.', icon: 'fog' },
  { id: 'bubble',  no: '06', name: 'Bubble & Snow',    cn: 'BUBBLE SNOW FX',desc: 'Smoke bubble machines, foam machines and snow machines.', icon: 'bubble' },
  { id: 'consumables', no:'07', name: 'Consumables & Accessories', cn: 'CONSUMABLES', desc: 'Fluids, papers, CO2 cylinders, cables and rigging accessories.', icon: 'consumables' }
];

/* helper to build spec rows compactly */
const S = (pairs) => pairs.map(([label, value]) => ({ label, value }));

const PRODUCTS = [
  /* ================= SPARK FX ================= */
  {
    id: 'qx-sp01', model: 'QX-SP01', cat: 'spark', page: 1,
    name: 'Waterfall Spark Machine',
    tag: 'Compact 650W waterfall spark machine with DMX512 and remote control.',
    image: 'card-01.jpg', sheet: 'sheet-01.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','650W'],
      ['Control','DMX512 / Remote control'], ['DMX Channel','2'],
      ['Spray Height','1.5–5.0 m'], ['N.W. / G.W.','6.5 kg / 7.3 kg'],
      ['Product Size','228 × 190 × 255 mm'], ['Packing Size','270 × 270 × 330 mm']
    ]),
    features: ['DMX512 and remote control','2 DMX channels','Adjustable spray height 1.5–5 m','Compact stage-safe housing']
  },
  {
    id: 'qx-sp02', model: 'QX-SP02', cat: 'spark', page: 2,
    name: 'Double Head Rotating Spark Machine',
    tag: '1500W dual-head rotating cold spark unit for wide coverage.',
    image: 'card-02.jpg', sheet: 'sheet-02.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1500W'],
      ['Control','DMX512 / Remote control'], ['DMX Channel','6'],
      ['Spray Height','2.0–5.0 m'], ['N.W. / G.W.','13.5 kg / 15.0 kg'],
      ['Product Size','290 × 290 × 400 mm'], ['Packing Size','415 × 410 × 465 mm']
    ]),
    features: ['Dual rotating heads','6 DMX channels','1500W output','Wide-area spark coverage']
  },
  {
    id: 'qx-sp03', model: 'QX-SP03', cat: 'spark', page: 3,
    name: '750W Spark Machine',
    tag: '750W cold spark machine with DMX512 and 6 m spray height.',
    image: 'card-03.jpg', sheet: 'sheet-03.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','750W'],
      ['Control','DMX512 / Remote control'], ['DMX Channel','2'],
      ['Spray Height','2.0–6.0 m'], ['N.W. / G.W.','7.8 kg / 8.6 kg'],
      ['Product Size','240 × 220 × 310 mm'], ['Packing Size','300 × 245 × 325 mm']
    ]),
    features: ['Up to 6 m spray height','DMX512 / remote','2 DMX channels','Rugged metal housing']
  },
  {
    id: 'qx-sp04', model: 'QX-SP04', cat: 'spark', page: 4,
    name: 'Spark Machine Battery',
    tag: 'Outdoor mobile power station for spark machines with 24V 20Ah battery.',
    image: 'card-04.jpg', sheet: 'sheet-04.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1200W'],
      ['Work Hours','120 min'], ['Full Charge Time','4–5 h'],
      ['Lithium Battery','24V / 20Ah'], ['N.W. / G.W.','7.0 kg / 7.5 kg'],
      ['Product Size','280 × 275 × 128 mm'], ['Packing Size','350 × 190 × 340 mm']
    ]),
    features: ['24V 20Ah lithium battery','Up to 120 min runtime','4–5 h full recharge','Outdoor mobile power supply']
  },
  {
    id: 'qx-sp05', model: 'QX-SP05', cat: 'spark', page: 5,
    name: '650W Spark Machine',
    tag: '650W spark machine with LCD display and remote operation.',
    image: 'card-05.jpg', sheet: 'sheet-05.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','650W'],
      ['Control','DMX512 / Remote control'], ['DMX Channel','2'],
      ['Spray Height','1.5–5.5 m'], ['N.W. / G.W.','5.9 kg / 6.2 kg'],
      ['Product Size','175 × 175 × 255 mm'], ['Packing Size','200 × 200 × 300 mm']
    ]),
    features: ['LCD control panel','DMX512 and remote','Adjustable 1.5–5.5 m','Lightweight 5.9 kg net weight']
  },
  {
    id: 'qx-sp06', model: 'QX-SP06', cat: 'spark', page: 6,
    name: 'Waterproof Spark Machine',
    tag: '750W waterproof spark machine for outdoor installations.',
    image: 'card-06.jpg', sheet: 'sheet-06.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','750W'],
      ['Control','DMX512 / Remote control'], ['DMX Channel','3'],
      ['Spray Height','1.5 m'], ['N.W. / G.W.','6.4 kg / 9.2 kg'],
      ['Product Size','250 × 230 × 270 mm']
    ]),
    features: ['Weather-resistant housing','3 DMX channels','DMX512 / remote control','Outdoor installation ready']
  },

  /* ================= FLAME FX ================= */
  {
    id: 'qx-fl01', model: 'QX-FL01', cat: 'flame', page: 7,
    name: 'Triple-way Flame Projector',
    tag: '600W triple-head flame projector with DMX512 control.',
    image: 'card-07.jpg', sheet: 'sheet-07.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','600W'],
      ['Control','DMX512'], ['DMX Channel','3'],
      ['Flame Height','1–3 m (3–10 ft)'], ['N.W. / G.W.','7.5 kg / 8.5 kg'],
      ['Product Size','285 × 220 × 330 mm'], ['Packing Size','350 × 290 × 370 mm']
    ]),
    features: ['Three flame heads','DMX512 operation','1–3 m flame height','Independent head control']
  },
  {
    id: 'qx-fl02', model: 'QX-FL02', cat: 'flame', page: 8,
    name: '200W Flame Machine',
    tag: 'Compact 200W flame machine for precise indoor flame accents.',
    image: 'card-08.jpg', sheet: 'sheet-08.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','200W'],
      ['Control','DMX512 / Electric control'], ['DMX Channel','1'],
      ['Flame Height','1–3 m (3–10 ft)'], ['N.W. / G.W.','3.3 kg / 5.0 kg'],
      ['Product Size','188 × 188 × 296 mm'], ['Packing Size','240 × 250 × 600 mm']
    ]),
    features: ['200W output','DMX512 / electric control','1 DMX channel','Portable compact body']
  },
  {
    id: 'qx-f90', model: 'QX-F90', cat: 'flame', page: 8,
    name: '90 Flame Machine',
    tag: '700W flame projector with 5–6 m vertical flame reach.',
    image: 'card-08.jpg', sheet: 'sheet-08.jpg',
    specs: S([
      ['Voltage','AC220V / AC110V'], ['Power','700W'],
      ['Control','DMX control'], ['DMX Channel','2'],
      ['Flame Height','5–6 m'], ['N.W. / G.W.','12 kg'],
      ['Product Size','345 × 325 × 325 mm'], ['Packing Size','400 × 390 × 400 mm']
    ]),
    features: ['5–6 m flame column','2 DMX channels','700W output','Safety interlock design']
  },
  {
    id: 'qx-f180', model: 'QX-F180', cat: 'flame', page: 9,
    name: '180 Flame Machine',
    tag: '1200W high-output flame projector reaching 8–10 m.',
    image: 'card-09.jpg', sheet: 'sheet-09.jpg',
    specs: S([
      ['Voltage','AC220V / AC110V'], ['Power','1200W'],
      ['Control','DMX control'], ['DMX Channel','8CH'],
      ['Flame Height','8–10 m'], ['N.W. / G.W.','27–42 kg'],
      ['Product Size','600 × 360 × 370 mm']
    ]),
    features: ['8–10 m flame reach','8 DMX channels','1200W high output','For large outdoor venues']
  },
  {
    id: 'qx-f5', model: 'QX-F5', cat: 'flame', page: 10,
    name: 'Five Head Flame Machine',
    tag: '2000W five-head flame projector for large-scale shows.',
    image: 'card-10.jpg', sheet: 'sheet-10.jpg',
    specs: S([
      ['Voltage','AC220V / AC110V'], ['Power','2000W'],
      ['Control','DMX control'], ['Flame Height','6–8 m'],
      ['N.W. / G.W.','50 kg / 66 kg'], ['Product Size','670 × 480 × 390 mm'],
      ['Packing Size','730 × 560 × 600 mm']
    ]),
    features: ['Five independent flame heads','2000W total output','6–8 m flame height','DMX programmable']
  },

  /* ================= CO2 FX ================= */
  {
    id: 'qx-c001', model: 'QX-C001', cat: 'co2', page: 11,
    name: 'LED CO2 Jet Machine',
    tag: '100W LED CO2 jet with 0–90° adjustable angle.',
    image: 'card-11.jpg', sheet: 'sheet-11.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','100W'],
      ['Angle','0–90° adjustable'], ['Max Pressure','1600 Psi'],
      ['DMX Channel','5'], ['Spray Height','10–12 m'],
      ['N.W. / G.W.','5.2 kg / 8.0 kg'], ['Product Size','270 × 200 × 390 mm']
    ]),
    features: ['0–90° adjustable nozzle','Built-in LED lighting','1600 Psi max pressure','5 DMX channels']
  },
  {
    id: 'qx-c002', model: 'QX-C002', cat: 'co2', page: 12,
    name: 'Angle CO2 Jet',
    tag: 'Manual angle CO2 jet with 1600 Psi and 8–10 m reach.',
    image: 'card-12.jpg', sheet: 'sheet-12.jpg',
    specs: S([
      ['Max Pressure','1600 Psi'], ['Control','Manual'],
      ['Spray Distance','8–10 m'], ['N.W.','5.2 kg'],
      ['Packing Size','420 × 300 × 300 mm']
    ]),
    features: ['Manual operation','1600 Psi rated','8–10 m jet distance','Adjustable angle']
  },
  {
    id: 'qx-c003', model: 'QX-C003', cat: 'co2', page: 12,
    name: 'CO2 Jet Machine',
    tag: '70W CO2 jet with 90° adjustable angle and 10–12 m spray.',
    image: 'card-12.jpg', sheet: 'sheet-12.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','70W'],
      ['Angle','90° adjustable'], ['Spray Height','10–12 m'],
      ['N.W. / G.W.','4.5 kg / 7.0 kg'], ['Product Size','310 × 280 × 250 mm']
    ]),
    features: ['90° adjustable output','10–12 m jet height','70W power draw','Compact 4.5 kg body']
  },
  {
    id: 'qx-c004', model: 'QX-C004', cat: 'co2', page: 12,
    name: 'Mini CO2 Jet Machine',
    tag: '70W mini CO2 jet with 180° adjustable angle.',
    image: 'card-12.jpg', sheet: 'sheet-12.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','70W'],
      ['Angle','180° adjustable'], ['Spray Height','10–12 m'],
      ['N.W. / G.W.','3.5 kg / 6.0 kg'], ['Product Size','310 × 280 × 250 mm']
    ]),
    features: ['180° adjustable angle','Lightweight 3.5 kg','10–12 m jet','Mini footprint']
  },
  {
    id: 'qx-c005', model: 'QX-C005', cat: 'co2', page: 13,
    name: '35W LED CO2 Blaster',
    tag: 'Handheld 35W LED CO2 blaster with seven tube colours.',
    image: 'card-13.jpg', sheet: 'sheet-13.jpg',
    specs: S([
      ['Power','35W'], ['Control','Manual'], ['Tube Colour','7 colours'],
      ['Spray Distance','6–8 m'], ['N.W. / G.W.','3.0 kg / 4.5 kg'],
      ['Product Size','695 × 205 × 100 mm'], ['Packing Size','760 × 300 × 160 mm']
    ]),
    features: ['7-colour LED tube','6–8 m spray distance','Handheld design','35W power']
  },
  {
    id: 'qx-c006', model: 'QX-C006', cat: 'co2', page: 14,
    name: 'LED CO2 Confetti Blaster',
    tag: '50W LED CO2 blaster combining jet and confetti effects.',
    image: 'card-14.jpg', sheet: 'sheet-14.jpg',
    specs: S([
      ['Power','50W'], ['Tube Colour','7 colours'], ['Control','Manual'],
      ['Spray Distance','6–8 m'], ['N.W. / G.W.','4.8 kg / 6.5 kg'],
      ['Product Size','660 × 350 × 245 mm'], ['Packing Size','760 × 410 × 315 mm']
    ]),
    features: ['CO2 + confetti combined','7-colour LED','50W output','Manual trigger']
  },
  {
    id: 'qx-c007', model: 'QX-C007', cat: 'co2', page: 14,
    name: 'LED CO2 Gas Column Gun',
    tag: '120W gas column gun with 12 × 3W RGB LEDs.',
    image: 'card-14.jpg', sheet: 'sheet-14.jpg',
    specs: S([
      ['Power','120W'], ['LED','12 pcs × 3W RGB'], ['Control','Manual'],
      ['Spray Distance','8–10 m'], ['N.W. / G.W.','3.3 kg / 4.4 kg'],
      ['Product Size','610 × 310 × 120 mm']
    ]),
    features: ['12 × 3W RGB LEDs','8–10 m column reach','120W output','Handheld CO2 gun']
  },
  {
    id: 'qx-c008', model: 'QX-C008', cat: 'co2', page: 14,
    name: '35W Mini CO2 Gun',
    tag: 'Ultra-light 35W mini CO2 gun for close-range effects.',
    image: 'card-14.jpg', sheet: 'sheet-14.jpg',
    specs: S([
      ['Power','35W'], ['Control','Manual'], ['Spray Distance','6–8 m'],
      ['N.W. / G.W.','1.0 kg / 2.5 kg'], ['Product Size','260 × 250 × 60 mm']
    ]),
    features: ['Only 1.0 kg net weight','6–8 m spray','Manual trigger','35W power']
  },
  {
    id: 'qx-c009', model: 'QX-C009', cat: 'co2', page: 15,
    name: 'Extended CO2 Gun',
    tag: '35W extended-reach CO2 gun with 6–8 m spray.',
    image: 'card-15.jpg', sheet: 'sheet-15.jpg',
    specs: S([
      ['Power','35W'], ['Control','Manual'], ['Spray Distance','6–8 m'],
      ['N.W.','1.4 kg'], ['Product Size','550 × 250 × 60 mm']
    ]),
    features: ['Extended nozzle','Manual operation','6–8 m reach','1.4 kg net weight']
  },
  {
    id: 'qx-c010', model: 'QX-C010', cat: 'co2', page: 15,
    name: '200W Two Cannons',
    tag: 'Twin-cannon 200W CO2 system with 10–13 m reach.',
    image: 'card-15.jpg', sheet: 'sheet-15.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','200W'],
      ['Control','DMX512 / Electric'], ['DMX Channel','2'],
      ['Spray Distance','10–13 m'], ['N.W. / G.W.','15.0 kg / 16.5 kg'],
      ['Product Size','600 × 380 × 300 mm']
    ]),
    features: ['Two cannon heads','DMX512 control','10–13 m reach','200W power']
  },
  {
    id: 'qx-c011', model: 'QX-C011', cat: 'co2', page: 16,
    name: 'Super CO2 Jet Cannon',
    tag: '200W super jet cannon with 1400 Psi and 10–15 m height.',
    image: 'card-16.jpg', sheet: 'sheet-16.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','200W'],
      ['Max Pressure','1400 Psi'], ['Control','DMX512 / Electric'],
      ['Spray Height','10–15 m'], ['N.W. / G.W.','15.0 kg / 16.5 kg'],
      ['Product Size','655 × 650 × 290 mm'], ['Packing Size','660 × 655 × 315 mm']
    ]),
    features: ['1400 Psi rated','DMX512 operation','10–15 m jet height','Heavy-duty cannon body']
  },
  {
    id: 'qx-c012', model: 'QX-C012', cat: 'co2', page: 16,
    name: '400W CO2 Four Cannons',
    tag: 'Four-cannon 400W CO2 system reaching 15–20 m.',
    image: 'card-16.jpg', sheet: 'sheet-16.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','400W'],
      ['Control','DMX512 / Electric'], ['DMX Channel','4'],
      ['Spray Height','15–20 m'], ['N.W. / G.W.','22.5 kg / 32.5 kg'],
      ['Product Size','725 × 390 × 390 mm']
    ]),
    features: ['Four independent cannons','4 DMX channels','15–20 m vertical reach','400W total output']
  },

  /* ================= CONFETTI FX ================= */
  {
    id: 'qx-c01', model: 'QX-C01', cat: 'confetti', page: 17,
    name: 'CO2 Double Head Confetti Rainbow Machine',
    tag: '300W dual-head CO2 confetti rainbow machine.',
    image: 'card-17.jpg', sheet: 'sheet-17.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','300W'],
      ['Control','DMX512 / Electric control'], ['DMX Channel','2'],
      ['Spray Distance','12–18 m'], ['N.W. / G.W.','20.0 kg / 23.0 kg'],
      ['Product Size','660 × 630 × 450 mm'], ['Packing Size','760 × 650 × 470 mm']
    ]),
    features: ['Dual confetti heads','CO2 powered','12–18 m throw','DMX512 operation']
  },
  {
    id: 'qx-c02', model: 'QX-C02', cat: 'confetti', page: 18,
    name: 'Confetti Rainbow Machine',
    tag: '200W confetti rainbow machine with 1400 Psi rating.',
    image: 'card-18.jpg', sheet: 'sheet-18.jpg',
    specs: S([
      ['Power','200W'], ['Max Pressure','1400 Psi'],
      ['Control','DMX512 / Electric'], ['Spray Height','4–5 m'],
      ['N.W. / G.W.','6.6 kg / 8.0 kg'], ['Product Size','270 × 270 × 555 mm']
    ]),
    features: ['Rainbow confetti stream','1400 Psi rated','DMX512 control','Compact vertical body']
  },
  {
    id: 'qx-c03', model: 'QX-C03', cat: 'confetti', page: 18,
    name: 'Confetti Rainbow Machine',
    tag: '1500W high-power confetti rainbow machine.',
    image: 'card-18.jpg', sheet: 'sheet-18.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1500W'],
      ['Spray Height','4–5 m'], ['N.W. / G.W.','7.0 kg / 8.0 kg'],
      ['Product Size','440 × 300 × 165 mm']
    ]),
    features: ['1500W high power','Horizontal low profile','Rainbow confetti output','4–5 m spray']
  },
  {
    id: 'qx-c04', model: 'QX-C04', cat: 'confetti', page: 18,
    name: 'High-power Paper Blowing Machine',
    tag: '1500W paper blower with 10–12 m spray height.',
    image: 'card-18.jpg', sheet: 'sheet-18.jpg',
    specs: S([
      ['Power','1500W'], ['Spray Height','10–12 m'],
      ['N.W. / G.W.','13.0 kg / 14.5 kg'], ['Product Size','640 × 350 × 300 mm']
    ]),
    features: ['1500W blower motor','10–12 m paper throw','For venue-wide effects','High-capacity chamber']
  },
  {
    id: 'qx-f01', model: 'QX-F01', cat: 'confetti', page: 19,
    name: 'Confetti Blaster',
    tag: '50W confetti blaster with 15–18 m launch height.',
    image: 'card-19.jpg', sheet: 'sheet-19.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','50W'],
      ['Control','DMX512 / Electric control'], ['DMX Channel','2'],
      ['Spray Height','15–18 m'], ['Gross Weight','66.0 kg'],
      ['Packing Size','740 × 380 × 1370 mm']
    ]),
    features: ['15–18 m confetti launch','DMX512 control','2 DMX channels','Large-capacity column']
  },
  {
    id: 'qx-f02', model: 'QX-F02', cat: 'confetti', page: 20,
    name: 'Small Confetti Blaster',
    tag: 'Compact confetti blaster with 7–8 m spray height.',
    image: 'card-20.jpg', sheet: 'sheet-20.jpg',
    specs: S([
      ['DMX Channel','2'], ['Spray Height','7–8 m'],
      ['Gross Weight','18.4 kg'], ['Packing Size','610 × 260 × 820 mm']
    ]),
    features: ['7–8 m spray height','DMX512 compatible','Compact 18.4 kg unit','Easy to position']
  },
  {
    id: 'qx-f03', model: 'QX-F03', cat: 'confetti', page: 20,
    name: 'CO2 Big Ribbon Machine',
    tag: 'CO2-driven ribbon machine with 15–25 m launch height.',
    image: 'card-20.jpg', sheet: 'sheet-20.jpg',
    specs: S([
      ['DMX Channel','2'], ['Spray Height','15–25 m'],
      ['Gross Weight','48.6 kg'], ['Packing Size','710 × 590 × 740 mm']
    ]),
    features: ['15–25 m ribbon reach','CO2 driven','DMX512 control','Big ribbon payload']
  },
  {
    id: 'qx-f04', model: 'QX-F04', cat: 'confetti', page: 21,
    name: '4-Shot Confetti Launcher',
    tag: '100W four-shot confetti launcher with 6–12 m reach.',
    image: 'card-21.jpg', sheet: 'sheet-21.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','100W'],
      ['Control','DMX512 / Electric'], ['DMX Channel','2'],
      ['Spray Height','6–12 m'], ['N.W. / G.W.','5.3 kg / 6.5 kg'],
      ['Product Size','565 × 115 × 220 mm']
    ]),
    features: ['Four independent shots','6–12 m launch','DMX512 operation','Compact 5.3 kg body']
  },
  {
    id: 'qx-f05', model: 'QX-F05', cat: 'confetti', page: 22,
    name: 'Double-shot Streamer Launcher',
    tag: 'DC12V dual-shot streamer launcher with 1800mAh battery.',
    image: 'card-22.jpg', sheet: 'sheet-22.jpg',
    specs: S([
      ['Voltage','DC12V'], ['Power','100W'],
      ['Control','Remote control / DMX512'], ['DMX Channel','4'],
      ['Spray Height','6–12 m'], ['Battery Capacity','1800 mAh'],
      ['N.W. / G.W.','3.0 kg / 3.5 kg'], ['Product Size','360 × 120 × 220 mm']
    ]),
    features: ['Dual streamer shots','4 DMX channels','1800mAh battery','Remote / DMX512']
  },
  {
    id: 'qx-f06', model: 'QX-F06', cat: 'confetti', page: 22,
    name: 'Single-shot Streamer Launcher',
    tag: 'DC12V single-shot streamer launcher for 6–12 m effects.',
    image: 'card-22.jpg', sheet: 'sheet-22.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','40W'],
      ['Control','Remote control / DMX512'], ['DMX Channel','2'],
      ['Spray Height','6–12 m'], ['N.W. / G.W.','2.4 kg / 3.0 kg'],
      ['Product Size','285 × 170 × 250 mm']
    ]),
    features: ['Single streamer shot','6–12 m launch','2 DMX channels','2.4 kg net weight']
  },
  {
    id: 'qx-f07', model: 'QX-F07', cat: 'confetti', page: 23,
    name: 'Swirl Confetti Machine',
    tag: 'AC220V swirl confetti machine with 60 m² coverage.',
    image: 'card-23.jpg', sheet: 'sheet-23.jpg',
    specs: S([
      ['Voltage','AC220V, 50Hz'], ['Power','100W'],
      ['Coverage Area','60 m²'], ['N.W. / G.W.','9.5 kg / 12.0 kg'],
      ['Product Size','725 × 360 × 225 mm'], ['Packing Size','770 × 410 × 270 mm']
    ]),
    features: ['Swirling confetti effect','60 m² coverage','AC220V operation','Wide throw pattern']
  },
  {
    id: 'qx-f08', model: 'QX-F08', cat: 'confetti', page: 23,
    name: 'LED Confetti Cannon',
    tag: '150W battery-powered LED confetti cannon with 8 h charge.',
    image: 'card-23.jpg', sheet: 'sheet-23.jpg',
    specs: S([
      ['Voltage','DC12V'], ['Power','150W'], ['Battery Capacity','3600 mAh'],
      ['Charging Time','8 h'], ['N.W. / G.W.','5.3 kg / 7.5 kg'],
      ['Product Size','725 × 360 × 225 mm'], ['Packing Size','510 × 510 × 440 mm']
    ]),
    features: ['Battery powered','Built-in LED lighting','3600mAh capacity','8 h charge time']
  },
  {
    id: 'qx-f09', model: 'QX-F09', cat: 'confetti', page: 24,
    name: 'Confetti Gun',
    tag: 'Manual 30W confetti gun with 8–10 m spray height.',
    image: 'card-24.jpg', sheet: 'sheet-24.jpg',
    specs: S([
      ['Voltage','DC12V'], ['Power','30W'], ['Control','Manual'],
      ['Spray Height','8–10 m'], ['N.W. / G.W.','2.5 kg / 3.5 kg'],
      ['Product Size','560 × 120 × 140 mm'], ['Packing Size','600 × 160 × 300 mm']
    ]),
    features: ['Handheld manual trigger','8–10 m spray','2.5 kg net weight','30W power']
  },
  {
    id: 'qx-f10', model: 'QX-F10', cat: 'confetti', page: 24,
    name: 'LED Confetti Gun',
    tag: 'Manual 30W LED confetti gun with 8–10 m spray.',
    image: 'card-24.jpg', sheet: 'sheet-24.jpg',
    specs: S([
      ['Voltage','DC12V'], ['Power','30W'], ['Control','Manual'],
      ['Spray Height','8–10 m'], ['N.W. / G.W.','2.5 kg / 3.5 kg'],
      ['Product Size','560 × 120 × 140 mm'], ['Packing Size','600 × 160 × 300 mm']
    ]),
    features: ['Integrated LED lighting','Manual trigger','8–10 m spray','2.5 kg net weight']
  },
  {
    id: 'qx-m3500', model: 'QX-M3500', cat: 'confetti', page: 25,
    name: '3500W Smoke Jet',
    tag: '3500W vertical smoke jet with DMX and remote control.',
    image: 'card-25.jpg', sheet: 'sheet-25.jpg',
    specs: S([
      ['Voltage','AC220V / AC110V'], ['Power','3500W'],
      ['Control Way','DMX control / Remote control'], ['Spray Height','8–10 m / 20 m'],
      ['Heating Time','8 min'], ['N.W. / G.W.','20 kg / 26 kg'],
      ['Product Size','580 × 400 × 500 mm']
    ]),
    features: ['3500W high-output heater','DMX + remote control','8–10 m / 20 m jet','8 min heat-up']
  },
  {
    id: 'qx-m2000', model: 'QX-M2000', cat: 'confetti', page: 26,
    name: '2000W Smoke Jet',
    tag: '2000W smoke jet with 8–10 m vertical output.',
    image: 'card-26.jpg', sheet: 'sheet-26.jpg',
    specs: S([
      ['Voltage','AC220V / AC110V'], ['Power','2000W'],
      ['Control Way','DMX control / Remote control'], ['Spray Height','8–10 m / 20 m'],
      ['Heating Time','8 min'], ['N.W. / G.W.','15 kg / 20 kg'],
      ['Product Size','390 × 340 × 340 mm']
    ]),
    features: ['2000W heater','DMX + remote','Vertical smoke jet','Compact 390 mm body']
  },
  {
    id: 'qx-m2500', model: 'QX-M2500', cat: 'confetti', page: 26,
    name: '2500W Smoke Jet',
    tag: '2500W smoke jet with DMX and remote operation.',
    image: 'card-26.jpg', sheet: 'sheet-26.jpg',
    specs: S([
      ['Voltage','AC220V / AC110V'], ['Power','2500W'],
      ['Control Way','DMX control / Remote control'], ['Spray Height','8–10 m / 20 m'],
      ['Heating Time','8 min'], ['N.W. / G.W.','18 kg / 21 kg'],
      ['Product Size','590 × 400 × 450 mm']
    ]),
    features: ['2500W output','8–10 m / 20 m jet','DMX and remote','8 min heat-up']
  },

  /* ================= FOG FX ================= */
  {
    id: 'qx-w01', model: 'QX-W01', cat: 'fog', page: 27,
    name: '3000W Double-head Water Mist Machine',
    tag: '3000W twin-head water mist machine with 70 m² coverage.',
    image: 'card-27.jpg', sheet: 'sheet-27.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','3000W'],
      ['Control','Remote control / DMX512'], ['Coverage Area','70 m² / 100 s'],
      ['Fuel / Water Tank','3.0 L / 10.5 L'], ['Water Consumption','4 L / 20 min'],
      ['Fuel Consumption','1 L / h'], ['N.W. / G.W.','54.0 kg / 56.5 kg'],
      ['Product Size','806 × 490 × 630 mm']
    ]),
    features: ['Twin mist heads','70 m² coverage','3.0L fuel + 10.5L water tank','DMX512 / remote']
  },
  {
    id: 'qx-w02', model: 'QX-W02', cat: 'fog', page: 28,
    name: '4000W Double-head Water Mist Machine',
    tag: '4000W twin-head water mist machine with 70 m² / 60 s coverage.',
    image: 'card-28.jpg', sheet: 'sheet-28.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','4000W'],
      ['Control','Remote control / DMX512'], ['Coverage Area','70 m² / 60 s'],
      ['Fuel / Water Tank','3.0 L / 10.5 L'], ['Water Consumption','4 L / 20 min'],
      ['Fuel Consumption','1 L / h'], ['N.W. / G.W.','55.0 kg / 59.0 kg'],
      ['Product Size','990 × 510 × 630 mm']
    ]),
    features: ['4000W high output','Twin-head mist','Fast 60 s coverage','DMX512 / remote']
  },
  {
    id: 'qx-fg01', model: 'QX-FG01', cat: 'fog', page: 29,
    name: '3500W Dry Ice Fog Machine',
    tag: '3500W dry ice machine covering 50–150 m².',
    image: 'card-29.jpg', sheet: 'sheet-29.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','3500W'],
      ['Control','Manual'], ['Consumable','Solid dry ice'],
      ['Coverage Area','50–150 m²'], ['Heat-up Time','12 min (110V: 20 min)'],
      ['Maximum Output','5–6 min'], ['N.W. / G.W.','8.8 kg / 11.0 kg'],
      ['Packing Size','480 × 440 × 460 mm']
    ]),
    features: ['Dry ice low fog','50–150 m² coverage','12 min heat-up','Portable 8.8 kg body']
  },
  {
    id: 'qx-fg02', model: 'QX-FG02', cat: 'fog', page: 30,
    name: '6000W Dry Ice Fog Machine',
    tag: '6000W dry ice machine for 150–300 m² venues.',
    image: 'card-30.jpg', sheet: 'sheet-30.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','6000W'],
      ['Control','Manual'], ['Consumable','Solid dry ice'],
      ['Coverage Area','150–300 m²'], ['Heat-up Time','18 min (110V: 25 min)'],
      ['Maximum Output','5–6 min'], ['N.W. / G.W.','17.2 kg / 22.5 kg'],
      ['Packing Size','680 × 590 × 720 mm']
    ]),
    features: ['6000W high power','150–300 m² coverage','18 min heat-up','Large dry ice capacity']
  },
  {
    id: 'qx-fg03', model: 'QX-FG03', cat: 'fog', page: 31,
    name: 'High Power Fog Machine',
    tag: '4000W fog machine with 5500 cu.ft/min smoke volume.',
    image: 'card-31.jpg', sheet: 'sheet-31.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','4000W'],
      ['Control','DMX512'], ['DMX Channel','2'],
      ['Fuel Consumption','70 ml/min'], ['Smoke Volume','5500 cu.ft/min'],
      ['N.W. / G.W.','36.0 kg / 38.0 kg'], ['Product Size','720 × 330 × 630 mm']
    ]),
    features: ['4000W heater','5500 cu.ft/min output','DMX512 control','70 ml/min fluid use']
  },
  {
    id: 'qx-fg04', model: 'QX-FG04', cat: 'fog', page: 32,
    name: 'Mini Morning Fog Machine',
    tag: '800W mini fog machine with 30 s warm-up.',
    image: 'card-32.jpg', sheet: 'sheet-32.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','800W'],
      ['Control','DMX512'], ['DMX Channel','1'],
      ['Fluid Consumption','0.5 L/h'], ['Warm-up Time','30 s'],
      ['N.W. / G.W.','7.5 kg / 9.0 kg'], ['Product Size','365 × 305 × 330 mm']
    ]),
    features: ['30 s quick warm-up','800W compact heater','DMX512 control','0.5 L/h fluid use']
  },
  {
    id: 'qx-fg05', model: 'QX-FG05', cat: 'fog', page: 32,
    name: '1200W Mist Haze Machine',
    tag: '1200W haze machine with 1 L / 6 h fluid economy.',
    image: 'card-32.jpg', sheet: 'sheet-32.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1200W'],
      ['Control','DMX512'], ['DMX Channel','2'],
      ['Fluid Consumption','1 L / 6 h'], ['Warm-up Time','80 s'],
      ['N.W. / G.W.','4.1 kg / 5.1 kg'], ['Product Size','360 × 280 × 290 mm']
    ]),
    features: ['1200W haze output','1 L / 6 h economy','DMX512 control','4.1 kg net weight']
  },
  {
    id: 'qx-fg06', model: 'QX-FG06', cat: 'fog', page: 32,
    name: '1500W Mist Haze Machine',
    tag: '1500W haze machine with 1 L / 6 h consumption.',
    image: 'card-32.jpg', sheet: 'sheet-32.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1500W'],
      ['Control','DMX512'], ['DMX Channel','2'],
      ['Fluid Consumption','1 L / 6 h'], ['Warm-up Time','4 min'],
      ['N.W. / G.W.','4.5 kg / 5.0 kg'], ['Product Size','250 × 140 × 205 mm']
    ]),
    features: ['1500W haze output','Compact 250 mm body','DMX512 control','1 L / 6 h economy']
  },
  {
    id: 'qx-fg07', model: 'QX-FG07', cat: 'fog', page: 33,
    name: 'Single Output Haze Machine',
    tag: '600W single-output haze machine with 1.5 L tank.',
    image: 'card-33.jpg', sheet: 'sheet-33.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','600W'],
      ['Control','DMX512'], ['DMX Channel','2'],
      ['Tank Capacity','1.5 L'], ['Fluid Consumption','24 h / 1.5 L'],
      ['N.W. / G.W.','32.0 kg / 33.0 kg'], ['Packing Size','520 × 400 × 465 mm']
    ]),
    features: ['Single haze output','1.5 L tank','24 h / 1.5 L runtime','DMX512 control']
  },
  {
    id: 'qx-fg08', model: 'QX-FG08', cat: 'fog', page: 33,
    name: 'Dual Output Haze Machine',
    tag: '600W dual-output haze machine with 1.5 L tank.',
    image: 'card-33.jpg', sheet: 'sheet-33.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','600W'],
      ['Control','DMX512'], ['DMX Channel','2'],
      ['Tank Capacity','1.5 L'], ['Fluid Consumption','24 h / 1.5 L'],
      ['N.W. / G.W.','32.5 kg / 33.5 kg'], ['Packing Size','520 × 400 × 465 mm']
    ]),
    features: ['Dual haze outputs','1.5 L tank','Even haze dispersion','DMX512 control']
  },
  {
    id: 'qx-fg09', model: 'QX-FG09', cat: 'fog', page: 34,
    name: 'Pro Morning Haze Machine',
    tag: '1500W professional haze machine with 5.0 L tank.',
    image: 'card-34.jpg', sheet: 'sheet-34.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1500W'],
      ['Control','Remote control / DMX512'], ['DMX Channel','2'],
      ['Tank Capacity','5.0 L'], ['Smoke Output','200 m²'],
      ['N.W. / G.W.','18.0 kg / 18.5 kg'], ['Packing Size','580 × 300 × 430 mm']
    ]),
    features: ['1500W professional haze','5.0 L large tank','200 m² output','Remote + DMX512']
  },
  {
    id: 'qx-fg10', model: 'QX-FG10', cat: 'fog', page: 34,
    name: 'Mini Outdoors Morning Fog Machine',
    tag: '3000W outdoor morning fog machine in a flight case.',
    image: 'card-34.jpg', sheet: 'sheet-34.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','3000W'],
      ['Control','Remote control / DMX512'], ['DMX Channel','2'],
      ['Tank Capacity','1.5 L'], ['Fluid Consumption','24 h / 1.5 L'],
      ['N.W. / G.W.','32.5 kg / 33.5 kg'], ['Packing Size','520 × 400 × 465 mm']
    ]),
    features: ['3000W outdoor output','Flight-case housing','DMX512 / remote','1.5 L tank']
  },
  {
    id: 'qx-s01', model: 'QX-S01', cat: 'fog', page: 35,
    name: '2000W Multi-Angle Fog Machine',
    tag: '2000W multi-angle fog machine with 3 L tank.',
    image: 'card-35.jpg', sheet: 'sheet-35.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','2000W'],
      ['Control','Wire control / Remote control'], ['Coverage Area','60–80 m²'],
      ['Capacity','3 L'], ['Spray Height','8–10 m'],
      ['N.W. / G.W.','9.0 kg / 10.0 kg'], ['Product Size','550 × 170 × 210 mm'],
      ['Packing Size','540 × 320 × 320 mm']
    ]),
    features: ['Adjustable output angle','3 L tank','8–10 m spray height','60–80 m² coverage']
  },
  {
    id: 'qx-s02', model: 'QX-S02', cat: 'fog', page: 36,
    name: '500W LED Smoke Machine',
    tag: '500W compact LED smoke machine with 8 min warm-up.',
    image: 'card-36.jpg', sheet: 'sheet-36.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','500W'],
      ['Warm-up Time','8 min'], ['LED','3 pcs × 3W RGB'],
      ['Control','Remote / Wire control'], ['N.W. / G.W.','1.5 kg / 2.3 kg'],
      ['Packing Size','250 × 150 × 175 mm']
    ]),
    features: ['3 × 3W RGB LEDs','1.5 kg ultralight','Remote / wire control','8 min warm-up']
  },
  {
    id: 'qx-s03', model: 'QX-S03', cat: 'fog', page: 36,
    name: '1500W Smoke Machine',
    tag: '1500W smoke machine with 6 L tank and 8–10 m spray.',
    image: 'card-36.jpg', sheet: 'sheet-36.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1500W'],
      ['Spray Distance','8–10 m'], ['Tank Capacity','6 L'],
      ['N.W. / G.W.','11.0 kg / 13.0 kg'], ['Packing Size','170 × 270 × 490 mm']
    ]),
    features: ['6 L large tank','8–10 m spray distance','1500W heater','Vertical body design']
  },
  {
    id: 'qx-s04', model: 'QX-S04', cat: 'fog', page: 36,
    name: '3000W Fog Machine',
    tag: '3000W fog machine with DMX512 and 10 min warm-up.',
    image: 'card-36.jpg', sheet: 'sheet-36.jpg',
    specs: S([
      ['Power','3000W'], ['Control','DMX512 / Remote'],
      ['Spray Distance','8–10 m'], ['Warm-up Time','10 min'],
      ['N.W. / G.W.','10.5 kg / 12.5 kg'], ['Packing Size','710 × 370 × 300 mm']
    ]),
    features: ['3000W output','DMX512 / remote','8–10 m spray','10 min heat-up']
  },
  {
    id: 'qx-s05', model: 'QX-S05', cat: 'fog', page: 37,
    name: '1500W LED Super Fog Machine',
    tag: '1500W fog machine with 24 × 3W RGB LEDs.',
    image: 'card-37.jpg', sheet: 'sheet-37.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1500W'],
      ['Control','DMX512 / Remote control'], ['LED','24 pcs × 3W RGB'],
      ['Spray Height','8–10 m'], ['Warm-up Time','4 min'],
      ['N.W. / G.W.','8.7 kg / 9.6 kg'], ['Product Size','480 × 325 × 190 mm'],
      ['Packing Size','570 × 370 × 260 mm']
    ]),
    features: ['24 × 3W RGB LEDs','4 min fast warm-up','DMX512 / remote','8–10 m spray height']
  },
  {
    id: 'qx-s06', model: 'QX-S06', cat: 'fog', page: 38,
    name: '1600W Smoke Jet Machine',
    tag: '1600W manual smoke jet with 66 × 31 × 12 cm body.',
    image: 'card-38.jpg', sheet: 'sheet-38.jpg',
    specs: S([
      ['Voltage','AC220V / AC110V'], ['Power','1600W'],
      ['Control Way','Manual'], ['Spray Height','8–10 m / 20 m'],
      ['Heating Time','8 min'], ['N.W. / G.W.','6 kg / 7 kg'],
      ['Product Size','660 × 310 × 120 mm']
    ]),
    features: ['1600W vertical jet','Manual operation','8 min heat-up','Slim 120 mm profile']
  },
  {
    id: 'qx-s07', model: 'QX-S07', cat: 'fog', page: 39,
    name: 'LED Direct Blast Smoke Machine',
    tag: '1200W direct-blast smoke machine with LED lighting.',
    image: 'card-39.jpg', sheet: 'sheet-39.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1200W'],
      ['Control','Electric control'], ['LED','Built-in LED'],
      ['N.W. / G.W.','4.3 kg / 5.3 kg'], ['Product Size','480 × 260 × 220 mm'],
      ['Packing Size','530 × 315 × 265 mm']
    ]),
    features: ['Direct horizontal blast','Built-in LED lighting','1200W output','4.3 kg net weight']
  },
  {
    id: 'qx-s08', model: 'QX-S08', cat: 'fog', page: 40,
    name: 'Direct Blast Smoke Machine',
    tag: '1200W direct-blast smoke machine for instant coverage.',
    image: 'card-40.jpg', sheet: 'sheet-40.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1200W'],
      ['Control','Electric control'], ['N.W. / G.W.','4.3 kg / 5.3 kg'],
      ['Product Size','480 × 260 × 220 mm'], ['Packing Size','530 × 315 × 265 mm']
    ]),
    features: ['Instant direct blast','Electric control','1200W heater','Compact 220 mm height']
  },

  /* ================= BUBBLE & SNOW FX ================= */
  {
    id: 'qx-b01', model: 'QX-B01', cat: 'bubble', page: 41,
    name: 'LED Smoke Bubble Machine',
    tag: '3000W smoke bubble machine with 48 × 3W RGB LEDs.',
    image: 'card-41.jpg', sheet: 'sheet-41.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','3000W'],
      ['Control','DMX512 / Remote control'], ['LED','48 pcs × 3W RGB'],
      ['N.W. / G.W.','23.7 kg / 25.0 kg'], ['Product Size','660 × 430 × 390 mm'],
      ['Packing Size','750 × 515 × 480 mm']
    ]),
    features: ['48 × 3W RGB LEDs','Smoke-filled bubbles','DMX512 / remote','3000W output']
  },
  {
    id: 'qx-b02', model: 'QX-B02', cat: 'bubble', page: 42,
    name: 'LED Smoke Bubble Machine',
    tag: '2000W smoke bubble machine with 24 × 3W RGB LEDs.',
    image: 'card-42.jpg', sheet: 'sheet-42.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','2000W'],
      ['LED','24 pcs × 3W RGB'], ['N.W. / G.W.','14.0 kg / 15.0 kg'],
      ['Packing Size','620 × 330 × 370 mm']
    ]),
    features: ['24 × 3W RGB LEDs','2000W output','Smoke bubble effect','14 kg net weight']
  },
  {
    id: 'qx-b03', model: 'QX-B03', cat: 'bubble', page: 42,
    name: 'LED Smoke Bubble Machine',
    tag: '1500W LED smoke bubble machine with 3 L capacity.',
    image: 'card-42.jpg', sheet: 'sheet-42.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1500W'],
      ['Control','DMX512'], ['DMX Channel','3'],
      ['Capacity','3 L'], ['N.W. / G.W.','13.0 kg / 14.5 kg'],
      ['Packing Size','515 × 425 × 490 mm']
    ]),
    features: ['1500W output','3 L bubble fluid tank','3 DMX channels','DMX512 operation']
  },
  {
    id: 'qx-b04', model: 'QX-B04', cat: 'bubble', page: 42,
    name: 'Waterproof 4-head Smoke Bubble Machine',
    tag: '1800W waterproof four-head smoke bubble machine.',
    image: 'card-42.jpg', sheet: 'sheet-42.jpg',
    specs: S([
      ['Power','1800W'], ['Control','DMX512 / Remote / Panel'],
      ['N.W. / G.W.','45 kg / 52 kg'], ['Packing Size','630 × 630 × 760 mm']
    ]),
    features: ['Four bubble heads','Waterproof construction','DMX / remote / panel','1800W output']
  },
  {
    id: 'qx-sn01', model: 'QX-SN01', cat: 'bubble', page: 43,
    name: '1800W Foam Machine',
    tag: '1800W foam machine with 10–13 m³/min output.',
    image: 'card-43.jpg', sheet: 'sheet-43.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1800W'],
      ['Control','Electric control'], ['Foam Output','10–13 m³/min'],
      ['Fuel Consumption','20 L/min'], ['N.W. / G.W.','60 kg / 95 kg (wooden box)'],
      ['Product Size','885 × 610 × 1045 mm'], ['Packing Size','1050 × 690 × 1190 mm']
    ]),
    features: ['10–13 m³/min foam','1800W output','20 L/min fluid use','High-volume production']
  },
  {
    id: 'qx-sn02', model: 'QX-SN02', cat: 'bubble', page: 44,
    name: 'Swing Snow Machine',
    tag: '1800W swing snow machine with 5.0 L drum and 300 m³ coverage.',
    image: 'card-44.jpg', sheet: 'sheet-44.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1800W'],
      ['Drum Capacity','5.0 L'], ['Snow Coverage','300 m³'],
      ['N.W. / G.W.','9.8 kg / 24.5 kg'], ['Product Size','480 × 330 × 510 mm']
    ]),
    features: ['Swinging snow throw','5.0 L drum','300 m³ coverage','1800W output']
  },
  {
    id: 'qx-sn03', model: 'QX-SN03', cat: 'bubble', page: 44,
    name: '1500W LED Snow Machine',
    tag: '1500W LED snow machine with 5.0 L tank and 50 m³ coverage.',
    image: 'card-44.jpg', sheet: 'sheet-44.jpg',
    specs: S([
      ['Voltage','AC110V/220V, 60Hz/50Hz'], ['Power','1500W'],
      ['Control','Remote control'], ['Tank Capacity','5.0 L'],
      ['Snow Coverage','50 m³'], ['N.W. / G.W.','10.0 kg / 11.0 kg'],
      ['Product Size','515 × 225 × 225 mm'], ['Packing Size','540 × 340 × 350 mm']
    ]),
    features: ['LED-lit snow output','5.0 L tank','50 m³ coverage','Remote operation']
  },

  /* ================= CONSUMABLES ================= */
  {
    id: 'qx-hc01', model: 'QX-HC01', cat: 'consumables', page: 45,
    name: 'Haze Liquid (Oil Base)',
    tag: 'Oil-based haze fluid supplied in 6.5 kg cartons.',
    image: 'sheet-45.jpg', sheet: 'sheet-45.jpg',
    specs: S([['Type','Oil-base haze liquid'],['Packing','6.5 kg / carton'],['Carton Size','270 × 180 × 260 mm']]),
    features: ['Oil-based formula','Long-lasting haze','6.5 kg carton','Stage-safe quality']
  },
  {
    id: 'qx-hc02', model: 'QX-HC02', cat: 'consumables', page: 45,
    name: 'Smoke Liquid',
    tag: 'Standard smoke machine fluid in 21 kg cartons.',
    image: 'sheet-45.jpg', sheet: 'sheet-45.jpg',
    specs: S([['Type','Smoke machine fluid'],['Packing','21.0 kg / carton'],['Carton Size','390 × 280 × 300 mm']]),
    features: ['Standard smoke fluid','Consistent output','21 kg carton','Low residue']
  },
  {
    id: 'qx-hc03', model: 'QX-HC03', cat: 'consumables', page: 45,
    name: 'Bubble Powder',
    tag: 'Concentrated bubble powder for bubble machines.',
    image: 'sheet-45.jpg', sheet: 'sheet-45.jpg',
    specs: S([['Type','Bubble machine concentrate'],['Packing','Bottle / carton']]),
    features: ['Concentrated formula','Easy mixing','Long-lasting bubbles','Bottle packed']
  },
  {
    id: 'qx-hc04', model: 'QX-HC04', cat: 'consumables', page: 45,
    name: 'Bubble Liquid',
    tag: 'Ready-to-use bubble fluid for all bubble machines.',
    image: 'sheet-45.jpg', sheet: 'sheet-45.jpg',
    specs: S([['Type','Ready-to-use bubble fluid'],['Packing','Bottle / carton']]),
    features: ['Ready to use','Dense bubble output','Clean-running formula','Bottle packed']
  },
  {
    id: 'qx-hc05', model: 'QX-HC05', cat: 'consumables', page: 45,
    name: 'Morning Haze Liquid',
    tag: 'Fine morning-haze fluid for haze machines.',
    image: 'sheet-45.jpg', sheet: 'sheet-45.jpg',
    specs: S([['Type','Morning haze fluid'],['Packing','11.0 kg / carton'],['Carton Size','380 × 300 × 240 mm']]),
    features: ['Fine haze particles','Long hang time','11 kg carton','Low odour']
  },
  {
    id: 'qx-hc06', model: 'QX-HC06', cat: 'consumables', page: 45,
    name: 'Low Fog Liquid',
    tag: 'Dedicated fluid for low fog and dry ice effects.',
    image: 'sheet-45.jpg', sheet: 'sheet-45.jpg',
    specs: S([['Type','Low fog fluid'],['Packing','22.0 kg / carton'],['Carton Size','415 × 250 × 250 mm']]),
    features: ['Dense low-lying fog','For low fog machines','22 kg carton','Consistent density']
  },
  {
    id: 'qx-hc07', model: 'QX-HC07', cat: 'consumables', page: 45,
    name: 'Color Flame Liquid',
    tag: 'Coloured flame fluid for flame projectors.',
    image: 'sheet-45.jpg', sheet: 'sheet-45.jpg',
    specs: S([['Type','Indoor / outdoor colour flame fluid'],['Packing','21.0 kg / carton'],['Carton Size','365 × 270 × 305 mm']]),
    features: ['Vivid coloured flames','Indoor / outdoor use','21 kg carton','Clean burn']
  },
  {
    id: 'qx-hc08', model: 'QX-HC08', cat: 'consumables', page: 45,
    name: 'Spark Machine Consumables',
    tag: 'Titanium spark granules for cold spark machines.',
    image: 'sheet-45.jpg', sheet: 'sheet-45.jpg',
    specs: S([['Type','Cold spark machine granules'],['Packing','18.5 kg / carton'],['Carton Size','570 × 430 × 270 mm']]),
    features: ['Cold spark granules','Consistent spark size','18.5 kg carton','For QX-SP series']
  },
  {
    id: 'qx-hc09', model: 'QX-HC09', cat: 'consumables', page: 46,
    name: 'Carbon Dioxide Cylinder',
    tag: '40 L and 80 L CO2 cylinders for CO2 jet systems.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Capacity','40 L / 80 L'],['Property','Non-combustible, non-toxic'],['Storage','Stored as usual cylinders']]),
    features: ['40 L and 80 L sizes','Non-combustible','Non-toxic CO2','For all CO2 jets']
  },
  {
    id: 'qx-hc10', model: 'QX-HC10', cat: 'consumables', page: 46,
    name: 'Cylinder Jacket',
    tag: 'Protective jacket for CO2 cylinders.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Type','CO2 cylinder protective cover']]),
    features: ['Protective outer layer','Fits 40 / 80 L cylinders','Easy to fit','Stage-safe finish']
  },
  {
    id: 'qx-hc11', model: 'QX-HC11', cat: 'consumables', page: 46,
    name: 'Colored Paper & Sequin Paper',
    tag: 'Slow-fall confetti rectangles and sequin paper.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Size','50 × 20 mm'],['Type','Slow-fall confetti / sequin'],['Packing','25 pcs / carton']]),
    features: ['50 × 20 mm rectangles','Slow-fall grade','Sequin and matte finishes','25 pcs per carton']
  },
  {
    id: 'qx-hc12', model: 'QX-HC12', cat: 'consumables', page: 46,
    name: 'Gold & Silver Sheets',
    tag: 'Metallic gold and silver confetti sheets.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Type','Metallic confetti sheets'],['Colours','Gold / Silver']]),
    features: ['Gold and silver finish','High-shine metallic','For confetti blowers','Bulk packed']
  },
  {
    id: 'qx-hc13', model: 'QX-HC13', cat: 'consumables', page: 46,
    name: 'DMX Signal Cable',
    tag: 'Standard 2 m DMX cable, custom lengths available.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Standard Length','2 m'],['Custom Length','Available on request']]),
    features: ['2 m standard length','Custom lengths available','Stage-grade shielding','Reliable DMX signal']
  },
  {
    id: 'qx-hc14', model: 'QX-HC14', cat: 'consumables', page: 46,
    name: 'Resin High Pressure Pipe',
    tag: 'High-pressure resin pipe for CO2 systems.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Type','High-pressure resin pipe'],['Application','CO2 jet systems']]),
    features: ['High-pressure rated','Resin construction','For CO2 systems','Flexible routing']
  },
  {
    id: 'qx-hc15', model: 'QX-HC15', cat: 'consumables', page: 46,
    name: 'Series Cable',
    tag: '1.2 m standard series cable, custom lengths available.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Standard Length','1.2 m'],['Custom Length','Available on request']]),
    features: ['1.2 m standard','Custom lengths available','Durable connectors','Stage series wiring']
  },
  {
    id: 'qx-hc16', model: 'QX-HC16', cat: 'consumables', page: 46,
    name: 'Metal Light Hook',
    tag: 'High-quality alloy hook for truss mounting.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Material','High-quality alloy'],['Type','Light / truss hook']]),
    features: ['Alloy construction','High load capacity','Truss mounting','Corrosion resistant']
  },
  {
    id: 'qx-hc17', model: 'QX-HC17', cat: 'consumables', page: 46,
    name: 'Confetti Cartridge',
    tag: 'Pre-loaded confetti cartridge for launchers.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Type','Pre-loaded confetti cartridge']]),
    features: ['Pre-loaded design','Quick reload','For confetti launchers','Clean dispensing']
  },
  {
    id: 'qx-hc18', model: 'QX-HC18', cat: 'consumables', page: 46,
    name: 'Metallic Confetti Rectangles',
    tag: '25 pcs per carton metallic confetti rectangles.',
    image: 'sheet-46.jpg', sheet: 'sheet-46.jpg',
    specs: S([['Size','50 × 20 mm'],['Packing','25 pcs / carton'],['Finish','Metallic']]),
    features: ['Metallic finish','50 × 20 mm cut','25 pcs per carton','Uniform fall rate']
  }
];

function catById(id) { return CATEGORIES.find(c => c.id === id); }
function productById(id) { return PRODUCTS.find(p => p.id === id); }
function productsByCat(cat) { return PRODUCTS.filter(p => p.cat === cat); }
