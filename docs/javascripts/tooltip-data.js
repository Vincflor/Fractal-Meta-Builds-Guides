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
  'food-steak': { manual: {
    kind: 'item',
    title: 'Cilantro Lime Sous-Vide Steak',
    rarity: 'Ascended',
    icon: 'https://render.guildwars2.com/file/D2C00407A3FFE06251BDE9DC13525FE167ABA3E6/2191069.png',
    usage: 'Double-click to consume.',
    effect: {
      icon: 'https://render.guildwars2.com/file/779D3F0ABE5B46C09CFC57374DA8CC3A495F291C/436367.png',
      label: 'Nourishment (1 h)',
      text: '66% Chance to Steal Life on Critical Hit'
    },
    facts: [
      '+100 Power',
      '+70 Ferocity',
      '+10% Karma',
      '+5% All Experience Gained',
      '+20% Magic Find',
      '+20% Gold Find',
      '+10% WXP Gained'
    ],
    desc: 'Gourmet Feast: Double-click to serve Cilantro Lime Sous-Vide Steaks to anyone nearby. Feast stays active for 5 minutes.',
    foot: ['Consumable', 'Required Level: 80', 'Account Bound']
  } },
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
  'relic-director': { item: 0 },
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
  'strider-strength': { manual: {
    title: 'Strider\u2019s Strength', meta: 'Trait',
    icon: 'https://render.guildwars2.com/file/E0FC234BC4FF7C9AEB39DF2C9B9E57CA01D81C25/1012646.png',
    desc: 'You and your pet gain power. Gain additional power while wielding a sword. Successfully evading an attack grants might.',
    facts: [
      { icon: 'https://render.guildwars2.com/file/D6CAECEA0FD5FADE04DD6970384ADC5DE309C506/2229322.png', text: '+120 Power' },
      { icon: 'https://render.guildwars2.com/file/D6CAECEA0FD5FADE04DD6970384ADC5DE309C506/2229322.png', text: '+120 Power while wielding a sword' },
      { icon: 'https://render.guildwars2.com/file/2FA9DF9D6BC17839BBEA14723F1C53D645DDB5E1/102852.png', text: 'Might (8s) when you successfully evade an attack' }
    ]
  } },
  'sword-3': { manual: {
    title: 'Serpent\u2019s Strike', recharge: 8,
    icon: 'https://render.guildwars2.com/file/26B3CC91C193FDC30873937B2FB735E1B7C6A83A/103126.png',
    desc: 'Leap to your target and cripple them. If your target is disabled, defiant, or movement impaired, immobilize them instead.',
    facts: [
      { icon: 'https://render.guildwars2.com/file/0AAB34BEB1C9F4A25EC612DDBEACF3E20B2810FA/156666.png', text: 'Range: 600' },
      { icon: 'https://render.guildwars2.com/file/9F19DB1D3E1629390F2360F2D866651BBC0F6155/1938788.png', text: 'Evade: \u00bds while leaping' },
      { icon: 'https://render.guildwars2.com/file/070325E519C178D502A8160523766070D30C0C19/102838.png', text: 'Crippled (3s): Movement speed decreased by 50%' },
      { icon: 'https://render.guildwars2.com/file/397A613651BFCA2832B6469CE34735580A2C120E/102844.png', text: 'Immobile (3s): Unable to move' },
      { icon: 'https://render.guildwars2.com/file/559B0AF9FB5E1243D2649FAAE660CCB338AACC19/102840.png', text: 'Poisoned (6s): Deals damage every second; -33% healing effectiveness' },
      { icon: 'https://render.guildwars2.com/file/A513F3653D33FBA4220D2D307799F8A327A36A3B/156656.png', text: 'Combo Finisher: Leap' }
    ]
  } },
  'relic-dragonhunter': { item: 100090 },
  'sigil-severance': { item: 84505 },
  'call-lightning': { skill: 12598 },
  'storm-spirit': { skill: 12493 },
  'unleashed-overbearing-smash': { skill: 63197 },

  // ---- Additional buffs (equipment header) ----
  'additional-buffs': { manual: {
    title: 'Additional Buffs', meta: 'Account upgrades',
    desc: 'These account-wide bonuses are assumed to be active for every template.',
    facts: [
      { icon: '../../icons/gear/fractal-god.png', text: 'Fractal God: +25 Agony Resistance, +7% outgoing damage and 100 health per second.' },
      { icon: '../../icons/gear/omnipotion.png', text: 'Infinite Mist Omnipotion: combined Mist Offensive, Defensive and Mobility potion effect.' },
      { icon: '../../icons/gear/jade-bot-core.png', text: 'Jade Bot Core: Tier 10: +235 Vitality.' }
    ]
  } },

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
};
