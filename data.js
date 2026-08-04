/* Mustang Armament — shared content model for all mockup layouts.
   Catalog, prices, calibers and image handles are REAL, read from
   mustangarmament.com on 2026-08-02. Images are hotlinked from Mustang's own
   Filestack CDN at full resolution.
   Engineering copy is quoted from Brian Kiraly in the PewView video
   "We Just Bought a Gun Company..." (2026-08-02). Nothing here is invented. */

const CDN = 'https://cdn.filestackcontent.com/';
const KEY = 'AUcm0ze0SHM76x9FhaHgpz';

/* w(handle)       -> full 5303px original (what the CDN actually holds)
   w(handle, 1400) -> transformed to a sane delivery width */
function img(handle, width) {
  if (!width) return CDN + handle;
  return `${CDN}${KEY}/resize=width:${width}/cache=expiry:max/${CDN}${handle}`;
}

const LOGO = 'qLk83eO1SyauZLhIEpPb';
const HERO = 'kV5gszQUSSmh0BVidNPQ';

const PRODUCTS = [
  { h:'b5FsL4dRQSuKnN19dord', name:'Custom Billet 11.5″ "Chesty" Tungsten Damascus', cal:'5.56×45mm NATO', price:4449.00, stock:true,  series:'Chesty', finish:'Tungsten Damascus', bbl:'11.5″' },
  { h:'nDsVNMZ7TJaLhCSTd0tV', name:'Custom Billet Folding 11.5″ "Chesty" Black Camo', cal:'5.56×45mm NATO', price:4799.99, stock:true,  series:'Chesty', finish:'Black Camo', bbl:'11.5″' },
  { h:'TjuVUoYkQka7SHTNpO8I', name:'Custom Billet 12.5″ "Chesty" Distressed FDE', cal:'5.56×45mm NATO', price:4599.00, stock:true,  series:'Chesty', finish:'Battle-worn FDE', bbl:'12.5″' },
  { h:'m0XA5IzTzWWek2rpQIcT', name:'Custom Billet 11.5″ "Chesty" Bronze Damascus', cal:'5.56×45mm NATO', price:4449.00, stock:false, series:'Chesty', finish:'Bronze Damascus', bbl:'11.5″' },
  { h:'4QPxg65cTLSoXXjqHJmv', name:'Custom Billet 12.5″ "Chesty" Tungsten Camo', cal:'5.56×45mm NATO', price:4449.99, stock:true,  series:'Chesty', finish:'Tungsten Camo', bbl:'12.5″' },
  { h:'KP63qxyTRNKWXRAw1TcN', name:'Custom Billet 8″ "Chesty" Distressed Grey', cal:'.300 AAC Blackout', price:4399.99, stock:true, series:'Chesty', finish:'Battle-worn Grey', bbl:'8″' },
  { h:'b53ARaXsRzGHvc02gybd', name:'Billet "Chesty" 10.5″ Smoked Bronze Damascus', cal:'.300 AAC Blackout', price:3699.99, stock:true, series:'Chesty', finish:'Smoked Bronze Damascus', bbl:'10.5″' },
  { h:'PbhE6NHISdipKfHPTJ95', name:'12.5″ Battleworn "Chesty" — bare rifle', cal:'5.56×45mm NATO', price:3299.99, stock:true, series:'Chesty', finish:'Battle-worn', bbl:'12.5″' },
  { h:'7HxbHkrRkyn65S4viyNA', name:'Custom Billet 12.3″ Fox Series Black Damascus', cal:'5.56×45mm NATO', price:3049.99, stock:true, series:'Fox', finish:'Black Damascus', bbl:'12.3″' },
  { h:'a1QRtJIZRieiS83lHjgH', name:'Custom Billet 12.5″ Fox Series Sig Dark Grey', cal:'5.56×45mm NATO', price:2999.99, stock:true, series:'Fox', finish:'Sig Dark Grey', bbl:'12.5″' },
  { h:'7NYPao7YQby0uIb4KyGd', name:'Custom Billet 8″ "Fox" ODG / Black', cal:'.300 AAC Blackout', price:2949.99, stock:true, series:'Fox', finish:'ODG / Black', bbl:'8″' },
  { h:'rdvDV4iZQrWB8mpfV54l', name:'Mustang 8″ "Fox" Sig Grey Camo', cal:'.300 AAC Blackout', price:2899.99, stock:true, series:'Fox', finish:'Sig Grey Camo', bbl:'8″' }
];

const money = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:2});

/* ---- The product thesis. Brian and the owners' own words. ---- */
const THESIS = {
  headline: 'It arrives sighted, tuned, torqued and ready to shoot.',
  sub: 'Not a rifle with a list of things left for you to do. A finished rifle, built by a Marine armorer, waiting at your FFL.',
  quotes: [
    { t:'It comes just like this. Sighted, tuned, torqued, ready to rock. All you got to do is take it out to the range and feed it some ammunition.' },
    { t:'This is what sets Mustang Armament apart — we’re actually a finished product.' },
    { t:'I can’t guarantee that we’re going to save you money. I can guarantee that we’re going to save you time. And that is the same thing.' }
  ],
  against: [
    'Most high-end ARs ship with mil-spec parts you intend to replace.',
    'Half of them don’t come with sights.',
    'Optics, trigger, buffer, muzzle device, accessories — another $2,000 before it’s what you wanted.',
    'Then Cerakote. Then five orders from five stores. Then the backorders. Then you do the labour.'
  ],
  kicker: 'Like selling a sports car with a Fisher-Price steering wheel and no windows.'
};

/* ---- Brian's record. His own account, on camera. ---- */
const HERITAGE = {
  eyebrow: 'Why it’s called Mustang',
  headline: 'Fifteen years being handed rifles that clank. Twelve more learning how to fix them.',
  body: [
    'Brian Kiraly retired in 2025 after twenty-seven years in the United States Marine Corps. The first fifteen he served enlisted, as an armorer. Then he earned his commission — a Mustang officer, an enlisted Marine who becomes an officer.',
    'That is where the company’s name comes from.',
    'Those fifteen years were spent being handed weapons that clanked and clunked, with nothing on them optimised. The rest was spent working out which answers on the civilian market actually fix that, and which combination of them gives a shooter the experience he’s looking for.',
    'Every Mustang rifle is the end of that argument.'
  ],
  pullquote: 'I got handed all of those mil-spec guns. They clank and they clunk. Nothing is optimized on the system.',
  pullattr: 'Brian Kiraly, founder',
  chesty: 'The Chesty Series is named for Lieutenant General Chesty Puller, the most decorated Marine in history.'
};

/* ---- Engineering. Brian's own spec walkthrough. ---- */
const SPECS = [
  { k:'Receivers & handguards', v:'Proprietary billet 7075 aluminium sets, American sourced. Arrives as solid bricks of aluminium on a pallet and is CNC machined in house.' },
  { k:'Fit & finish', v:'Zero play between upper, lower and handguard — with no tensioning devices whatsoever.' },
  { k:'Barrels', v:'Creed Monarch cold hammer forged, cut to Mustang’s own proprietary "duty precision" taper, spiral fluted.' },
  { k:'Gas system', v:'Every barrel’s gas port is individually sized to run at its optimum with a high-flow suppressor.' },
  { k:'Recoil system', v:'JP Enterprises tuned recoil system inside the buffer tube.' },
  { k:'.300 Blackout', v:'Kynshot hydraulic recoil system — runs suppressed and unsuppressed at subsonic.' },
  { k:'Trigger', v:'Geissele.' },
  { k:'Castle nut', v:'Ratcheting enhanced castle nut that doubles as a QD sling point.' },
  { k:'Handguard', v:'Ribbed for surface area. Sheds heat faster than a smooth tube — deliberate, not decoration.' },
  { k:'Hand stop', v:'Doubles as a QD sling mount and keeps a hot suppressor off the table.' },
  { k:'Parts selection', v:'Grip, ambi selector, magazine release, takedown pins, foregrip. Every piece picked, not defaulted.' }
];

const FINISHES = [
  { n:'Damascus',        d:'Marbled, no two alike' },
  { n:'Tiger Stripe',    d:'Laser engraved over Cerakote. Mustang’s own pattern' },
  { n:'Battle-worn',     d:'Distressed FDE, bronze or grey' },
  { n:'Traditional camo',d:'Multi-tone Cerakote' },
  { n:'Black',           d:'Straight Cerakote' }
];

/* ---- Third-party judgement. All public, all verifiable. ---- */
const VOUCH = {
  line: 'Three reviewers arrived at the same rifle independently.',
  items: [
    { who:'Honest Outlaw', what:'Called the Mustang Chesty the best AR-15 he has ever shot.' },
    { who:'PewView',       what:'Phoned him to check he meant it, then bought one. Now a part owner.' },
    { who:'The Fat Electrician', what:'Saw the same review, ordered the same rifle. Now a part owner.' }
  ],
  note: 'Two of them ended up buying into the company.'
};

const SERVICES = [
  { n:'Suppressors',      d:'Rifle, pistol, rimfire and shotgun.' },
  { n:'Custom builds',    d:'Built to your spec, to the same standard.' },
  { n:'Training Division',d:'Instruction from twenty-seven years of it.' },
  { n:'Consulting',       d:'Product development, compliance strategy, manufacturing advisory.' }
];

const FACTS = [
  { n:'27',   l:'years in the Marine Corps' },
  { n:'15',   l:'of them as an armorer' },
  { n:'7075', l:'billet aluminium, US sourced' },
  { n:'0',    l:'play, with no tensioning devices' }
];
