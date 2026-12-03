// Tooltip data. Fill in one number per item, then save.
//   { skill: 12345 }  = a skill     { trait: 12345 } = a trait     { item: 12345 } = an item
//   { id: 12345 }     = skill or trait (the site tries both)
//   { manual: {...} } = write the tooltip yourself (see 'sic-em' below)
// A line with 0 shows no tooltip until you put the real number in.
window.TIP_DATA = {

  // ---- Overview ----
  'sic-em': { manual: {
    title: "Sic 'Em!",
    recharge: 28,
    desc: 'Command. Your pet rushes at your foe, revealing them and dealing increased damage.',
    facts: ["'Sic 'Em!'(10s): Focus on a target for increased damage.", 'Revealed(6s): You cannot stealth', 'Range: 2,000']
  } },
  'one-wolf-pack': { id: 45717 },  // One Wolf Pack
  'whirling-defense': { id: 12639 },  // Whirling Defense
  'quickness': { skill: 1187 },  // Quickness (please verify this number)
  'live-fast': { id: 2071 },  // Live Fast
  'essence-of-speed': { id: 2085 },  // Essence of Speed
  'we-heal-as-one': { id: 31914 },  // “We Heal As One!”
  'slaying-potion': { item: 50082 },  // Powerful Potion of Slaying Scarlet’s Armies
  'sigil-serpent-slaying': { item: 24658 },  // Superior Sigil of Serpent Slaying

  // ---- Equipment ----
  'fractal-god': { item: 47222 },  // Fractal God
  'jade-bot-core': { item: 96613 },  // Jade Bot Core: Tier 10
  'food-steak': { item: 91805 },  // Cilantro Lime Sous-Vide Steak
  'sharpening-stone': { item: 9443 },  // Superior Sharpening Stone
  'sigil-force': { item: 24615 },  // Superior Sigil of Force
  'sigil-impact': { item: 24868 },  // Superior Sigil of Impact
  'infusion-mighty': { item: 37131 },  // Mighty +9 Infusion
  'hammer': { item: 46763 },  // Berserker's Hammer Main Hand
  'axe-main': { item: 46759 },  // Berserker's Axe Main Hand
  'axe-off': { item: 46759 },  // Berserker's Axe Off Hand
  'sigil-celerity-superior': { item: 24865 },  // Superior Sigil of Celerity
  'sword': { item: 46774 },  // Diviner's Sword Main Hand
  'sigil-celerity-major': { item: 24864 },  // Major Sigil of Celerity
  'warhorn': { item: 46777 },  // Diviner's Warhorn Off Hand
  'longbow': { item: 46765 },  // Longbow Two Handed
  'staff': { item: 46773 },  // Staff Two Handed
  'relic-firework': { item: 100947 },  // Relic of Firework
  'rune-scholar': { item: 24836 },  // Superior Rune of the Scholar
  'b-helm': { item: 48087 },  // Berserker's Helm
  'b-shoulders': { item: 48089 },  // Berserker's Shoulders
  'b-coat': { item: 48085 },  // Berserker's Coat
  'b-gloves': { item: 48086 },  // Berserker's Gloves
  'b-leggings': { item: 48088 },  // Berserker's Leggings
  'b-boots': { item: 48084 },  // Berserker's Boots
  'b-backpiece': { item: 0 },  // Berserker's Backpiece
  'b-accessory-1': { item: 0 },  // Berserker's Accessory
  'b-accessory-2': { item: 0 },  // Berserker's Accessory
  'b-amulet': { item: 0 },  // Berserker's Amulet
  'b-ring-1': { item: 0 },  // Berserker's Ring
  'b-ring-2': { item: 0 },  // Berserker's Ring
  'relic-claw': { item: 0 },  // Relic of the Claw Relic
  'rune-fireworks': { item: 0 },  // Superior Rune of the Fireworks
  'd-helm': { item: 0 },  // Diviner's Helm
  'd-shoulders': { item: 0 },  // Diviner's Shoulders
  'd-coat': { item: 0 },  // Diviner's Coat
  'd-gloves': { item: 0 },  // Diviner's Gloves
  'd-leggings': { item: 0 },  // Diviner's Leggings
  'd-boots': { item: 0 },  // Diviner's Boots
  'd-backpiece': { item: 0 },  // Diviner's Backpiece
  'd-accessory-1': { item: 0 },  // Diviner's Accessory
  'd-accessory-2': { item: 0 },  // Diviner's Accessory
  'd-amulet': { item: 0 },  // Diviner's Amulet
  'd-ring-1': { item: 0 },  // Diviner's Ring
  'd-ring-2': { item: 0 },  // Diviner's Ring
  'relic-director': { item: 0 },  // Relic of the Director Relic
  'relic-brawler': { item: 0 },  // Relic of the Brawler Relic
};
