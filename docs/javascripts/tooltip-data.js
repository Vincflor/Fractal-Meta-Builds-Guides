// Tooltip overrides (optional). Skills, traits and most items are found automatically by name.
// Only add a line here when a tooltip is missing or wrong:
//   { skill: 12345 }  = a skill     { trait: 12345 } = a trait     { item: 12345 } = an item
//   { id: 12345 }     = skill or trait (the site tries both)
//   { manual: { title: 'Name', desc: 'Text', facts: ['Line 1', 'Line 2'] } } = write it yourself
// A line with 0 is ignored. The number is the "API" id shown on the item's Guild Wars 2 wiki page.
window.TIP_DATA = {

  // ---- Overview ----
  'sic-em': { id: 12633 },
  'one-wolf-pack': { id: 45717 },
  'whirling-defense': { id: 12639 },
  'quickness': { manual: {
    title: 'Quickness', meta: 'Boon',
    desc: 'Skills and actions are 50% faster.',
    facts: [
      'Increases the speed of weapon skills, utility skills and other actions.',
      'Stacks duration.'
    ]
  } },
  'live-fast': { trait: 2071 },
  'essence-of-speed': { trait: 2085 },
  'we-heal-as-one': { id: 31914 },
  'resounding-timbre': { trait: 1606 },
  'slaying-potion': { item: 50082 },
  'sigil-serpent-slaying': { item: 24658 },
  'frost-trap': { skill: 12492 },
  'signet-of-the-wild': { skill: 12491 },
  'strength-of-the-pack': { skill: 12516 },
  'poisonous-cloud': { skill: 12675 },
  'overbearing-smash': { skill: 63075 },
  'path-of-scars': { skill: 12638 },
  'point-blank-shot': { skill: 12511 },
  'winters-bite': { skill: 12490 },

  // ---- Equipment ----
  'fractal-god': { manual: {
    kind: 'item',
    title: 'Fractal God',
    icon: 'https://render.guildwars2.com/file/4F62FCB59814EF5F4DFDFBE7C4B6253F31BC587F/1465587.png',
    desc: 'Gain 25 agony resistance, 7% outgoing damage, and 100 health per second.'
  } },
  'omnipotion': { manual: {
    kind: 'item',
    title: 'Infinite Mist Omnipotion',
    rarity: 'Ascended',
    icon: 'https://render.guildwars2.com/file/95C16C472B440EAEB46FA6CFBE1073527EB27909/1601441.png',
    desc: 'Grants the combined full effects of the Mist Offensive, Defensive, and Mobility potions. Using it in the Fractals of the Mists applies the effect to your entire group.',
    facts: [
      '+15% outgoing damage',
      '-25% incoming damage',
      '+25% movement speed',
      '+50% endurance recharge',
      'Up to +225 Toughness, Vitality and Concentration at 150 Agony Resistance'
    ],
    foot: ['Gizmo', 'Required Level: 80', 'Account Bound']
  } },
  'jade-bot-core': { item: 96613 },
  'food-steak': { item: 91805 },
  'food-tofu': { item: 96793 },
  'food-coriander': { item: 12396 },
  'food-steak-asparagus': { item: 12432 },
  'food-dragon-bun': { item: 43360 },
  'sharpening-stone': { item: 9443 },
  'sigil-force': { item: 24615 },
  'sigil-impact': { item: 24868 },
  'infusion-mighty': { item: 37131 },
  'sigil-celerity-superior': { item: 24865 },
  'sigil-celerity-major': { item: 24864 },
  'rune-scholar': { item: 24836 },
  'relic-firework': { item: 100947 },
  'relic-claw': { item: 103574 },
  'relic-brawler': { item: 100527 },
  'relic-director': { item: 109351 },
  'rune-fireworks': { item: 89999 },

  // ---- Notes ----
  'predators-cunning': { trait: 2161 },
  'scepter-of-thorn': { item: 49943 },
  'power': { manual: {
    title: 'Power', meta: 'Primary attribute',
    icon: 'https://render.guildwars2.com/file/D6CAECEA0FD5FADE04DD6970384ADC5DE309C506/2229322.png',
    desc: 'Increases all strike damage. Damage scales linearly with Power.',
    facts: [
      { icon: 'https://render.guildwars2.com/file/D6CAECEA0FD5FADE04DD6970384ADC5DE309C506/2229322.png', text: '+10 Power ≈ +1% strike damage' },
      { text: 'Base Power at level 80: 1000' },
      { text: 'Main sources: equipment and Might' }
    ]
  } },
  'strider-strength': { trait: 1700 },
  'sword-3': { skill: 12482 },
  'relic-dragonhunter': { item: 100090 },
  'sigil-severance': { item: 84505 },
  'call-lightning': { skill: 12598 },
  'storm-spirit': { skill: 12493 },
  'unleashed-overbearing-smash': { skill: 63197 },

  // ---- Gameplay ----
  'twice-as-vicious': { trait: 2127 },
  'loud-whistle': { trait: 974 },
  'go-for-the-throat': { trait: 1066 },
  'lesser-sic-em': { skill: 79371 },
  'beastmode': { skill: 42944 },
  'leave-beastmode': { skill: 43014 },
  'exposed': { manual: {
    title: 'Exposed', meta: 'Effect',
    icon: '../../icons/gameplay/exposed.png',
    desc: 'The target takes increased strike damage.',
    facts: ['Commonly applied by fractal mechanics and defiance breaks.']
  } },
  'stun': { manual: {
    title: 'Stun', meta: 'Control effect',
    icon: '../../icons/gameplay/stun.png',
    desc: 'Stun disables all skills and interrupts the target. It deals defiance bar damage.',
    facts: ['Stunned foes take increased damage from Superior Sigil of Impact.']
  } },
  'brutal-charge': { skill: 46432 },
  'worldly-impact': { skill: 40729 },
  'thump': { skill: 69212 },
  'unleashed-thump': { skill: 63208 },
  'barrage': { skill: 12469 },
  'unleashed-wild-swing': { skill: 63438 },
  'unleashed-savage-shock-wave': { skill: 63335 },
  'weapon-swap': { manual: {
    title: 'Weapon Swap',
    meta: 'Skill',
    desc: 'Swap to your other weapon set.'
  } },
};
