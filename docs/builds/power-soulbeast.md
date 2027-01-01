---
layout: build
icon: gw2/soulbeast
title: Power Soulbeast
header_icon: icons/soulbeast.svg
subtitle: Power Damage Build
lang_label: Language
languages:
- label: English
  url: ../power-soulbeast/
  current: true
- label: Español
  url: ../power-soulbeast-es/
gear:
  buffs:
  - name: Fractal God
    icon: icons/gear/fractal-god.png
    tt: fractal-god
  - name: Infinite Mist Omnipotion
    icon: icons/gear/omnipotion.png
    tt: omnipotion
  - name: 'Jade Bot Core: Tier 10'
    icon: icons/gear/jade-bot-core.png
    tt: jade-bot-core
  notes:
  - title: Situational Weapons
    anchor: situational-weapons
    body: |-
      ::note-label:: Weapon Set 1

      - **Hammer** — the standard pick for most encounters. It deals strong damage, offers optional CC, and can strip boons.

      ::skill-line:: Hammer skills: <span class="skill-strip" data-weapon="Hammer" data-unleashed="2,4,5"></span>

      ::sub-start
      - Need extra CC? Swap Hammer 5 → {{thump}}. Useful on Artsariiv and MAMA.
      - Don’t need the CC or the {{twice-as-vicious}} proc? Swap Hammer 3 → {{unleashed-overbearing-smash}}. It also strips 2 boons.
      ::sub-end

      - **Longbow** — use it when the phase timing lets you precast {{barrage}} into the phase (e.g. Ensolyss).

      ::note-label:: Weapon Set 2

      - **Sword/Axe** — an alternative to Axe/Axe. You get stronger auto attacks, extra mobility, a temporary {{power}} from {{strider-strength}}, and an evade with {{sword-3}} (Sword 3). In return you lose the ranged option, your skills are weaker, you must stay in melee range, and you get animation locks. Do not use mainhand Sword in low gravity.
  - title: Sigil Note
    anchor: sigil
    body: '- Replace with {{sigil-serpent-slaying}} at Siax and Ensolyss, or with {{sigil-severance}} where you don’t benefit
      from Exposed (e.g. Artsariiv).'
  - title: Utility Note
    anchor: utility
    body: '- At Arkk, swap to {{slaying-potion}}.'
  - title: Food Note
    anchor: food
    body: |-
      - *Optional:* use foods that grant a temporary Power buff after killing an add. They stack with your normal food and are only worth it on fights with adds:

      ::food-row:: food-tofu|food-coriander|food-steak-asparagus|food-dragon-bun
  - title: Relic Note
    anchor: relic
    body: '- Replace with {{relic-firework}} if an encounter requires you to kill adds (e.g. Arkk, MAMA).'
  notes_es:
  - title: Armas situacionales
    anchor: situational-weapons
    body: |-
      ::note-label:: Conjunto de armas 1

      - **Martillo**: la opción estándar para la mayoría de los encuentros. Inflige mucho daño, ofrece control opcional y puede eliminar bendiciones.

      ::skill-line:: Habilidades de martillo: <span class="skill-strip" data-weapon="Hammer" data-unleashed="2,4,5"></span>

      ::sub-start
      - ¿Necesitas más control? Cambia Martillo 5 por {{thump}}. Es útil contra Artsariiv y MAMA.
      - ¿No necesitas el control ni activar {{twice-as-vicious}}? Cambia Martillo 3 por {{unleashed-overbearing-smash}}. También elimina 2 bendiciones.
      ::sub-end

      - **Arco largo**: úsalo cuando el ritmo de la fase te permita preparar {{barrage}} antes de que empiece (por ejemplo, contra Ensolyss).

      ::note-label:: Conjunto de armas 2

      - **Espada/hacha**: alternativa a hacha/hacha. Tiene ataques automáticos más fuertes, más movilidad, una bonificación temporal de {{power|120 de potencia}} de {{strider-strength}} y una evasión con {{sword-3}} (espada 3). A cambio, pierdes el ataque a distancia, tus habilidades son más débiles, debes mantenerte cuerpo a cuerpo y quedas bloqueado por las animaciones. No uses espada en la mano principal con gravedad baja.
  - title: Nota sobre el sello
    anchor: sigil
    body: '- Cambia {{sigil-impact}} por {{sigil-serpent-slaying}} contra Siax y Ensolyss, o por {{sigil-severance}} cuando
      no puedas aprovechar Exposed (por ejemplo, contra Artsariiv).'
  - title: Nota sobre la utilidad
    anchor: utility
    body: '- Contra Arkk, cambia {{sharpening-stone}} por {{slaying-potion}}.'
  - title: Nota sobre la comida
    anchor: food
    body: |-
      - *Opcional:* usa comidas que otorguen una bonificación temporal de potencia al eliminar un enemigo adicional. Se acumulan con tu comida habitual y solo valen la pena en encuentros con enemigos adicionales:

      ::food-row:: food-tofu|food-coriander|food-steak-asparagus|food-dragon-bun
  - title: Nota sobre la reliquia
    anchor: relic
    body: '- Cámbiala por {{relic-firework}} si el encuentro requiere eliminar enemigos adicionales (por ejemplo, Arkk o MAMA).'
  stats:
  - label: Power
    value: '4051'
  - label: Pet Attribute Bonus
    value: '0'
  - label: Toughness
    value: '1375'
  - label: Armor
    value: '2549'
  - label: Vitality
    value: '1672'
  - label: Health
    value: '22642'
  - label: Precision
    value: '2110'
  - label: Critical Chance
    value: 107.86%
  - label: Ferocity
    value: '2145'
  - label: Critical Damage
    value: 293%
  - label: Condition Damage
    value: '900'
  - label: Healing Power
    value: '0'
  - label: Expertise
    value: '0'
  - label: Condition Duration
    value: 10%
  - label: Concentration
    value: '225'
  - label: Boon Duration
    value: 15%
  - label: Agony Resistance
    value: '150'
  - label: Magic Find
    value: '0'
  tabs:
  - num: '#1'
    label: Main
    columns:
    - blocks:
      - items:
        - name: Berserker's
          slot: Helm
          icon: icons/gear/helm.png
          tt: b-helm
          subs:
          - tt: rune-scholar
            icon: icons/gear/rune-scholar.png
            text: Superior Rune of the Scholar
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Shoulders
          icon: icons/gear/shoulders.png
          tt: b-shoulders
          subs:
          - tt: rune-scholar
            icon: icons/gear/rune-scholar.png
            text: Superior Rune of the Scholar
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Coat
          icon: icons/gear/coat.png
          tt: b-coat
          subs:
          - tt: rune-scholar
            icon: icons/gear/rune-scholar.png
            text: Superior Rune of the Scholar
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Gloves
          icon: icons/gear/gloves.png
          tt: b-gloves
          subs:
          - tt: rune-scholar
            icon: icons/gear/rune-scholar.png
            text: Superior Rune of the Scholar
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Leggings
          icon: icons/gear/leggings.png
          tt: b-leggings
          subs:
          - tt: rune-scholar
            icon: icons/gear/rune-scholar.png
            text: Superior Rune of the Scholar
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Boots
          icon: icons/gear/boots.png
          tt: b-boots
          subs:
          - tt: rune-scholar
            icon: icons/gear/rune-scholar.png
            text: Superior Rune of the Scholar
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
    - blocks:
      - items:
        - name: Berserker's
          slot: Backpiece
          icon: icons/gear/backpiece.png
          tt: b-backpiece
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Accessory
          icon: icons/gear/accessory-1.png
          tt: b-accessory-1
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Accessory
          icon: icons/gear/accessory-2.png
          tt: b-accessory-2
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Amulet
          icon: icons/gear/amulet.png
          tt: b-amulet
          subs: []
        - name: Berserker's
          slot: Ring
          icon: icons/gear/ring-1.png
          tt: b-ring-1
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Ring
          icon: icons/gear/ring-2.png
          tt: b-ring-2
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Relic of the Dragonhunter
          slot: Relic
          icon: icons/gear/relic-dragonhunter.png
          tt: relic-dragonhunter
          subs: []
    - blocks:
      - heading: Primary Weapon Set
      - items:
        - name: Berserker's Hammer
          slot: Main Hand
          icon: icons/gear/hammer.png
          tt: hammer
          subs:
          - tt: sigil-force
            icon: icons/gear/sigil-force.png
            text: Superior Sigil of Force
          - tt: sigil-impact
            icon: icons/gear/sigil-impact.png
            text: Superior Sigil of Impact
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
      - heading: Secondary Weapon Set
      - items:
        - name: Berserker's Axe
          slot: Main Hand
          icon: icons/gear/axe.png
          tt: axe-main
          subs:
          - tt: sigil-force
            icon: icons/gear/sigil-force.png
            text: Superior Sigil of Force
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's Axe
          slot: Off Hand
          icon: icons/gear/axe.png
          tt: axe-off
          subs:
          - tt: sigil-impact
            icon: icons/gear/sigil-impact.png
            text: Superior Sigil of Impact
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
      - heading: Other Items
      - items:
        - name: Food
          slot: null
          icon: icons/gear/food-steak.png
          tt: null
          subs:
          - tt: food-steak
            icon: icons/gear/food-steak.png
            text: Cilantro Lime Sous-Vide Steak
        - name: Utility
          slot: null
          icon: icons/gear/sharpening-stone.png
          tt: null
          subs:
          - tt: sharpening-stone
            icon: icons/gear/sharpening-stone.png
            text: Superior Sharpening Stone
  - num: '#2'
    label: Pre-cast
    stat: 1538
    info: '{{scepter-of-thorn}} is required for this template.'
    columns:
    - blocks:
      - items:
        - name: Diviner's
          slot: Helm
          icon: icons/gear/helm.png
          tt: d-helm
          subs:
          - tt: rune-fireworks
            icon: icons/gear/rune-fireworks.png
            text: Superior Rune of Fireworks
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Shoulders
          icon: icons/gear/shoulders.png
          tt: d-shoulders
          subs:
          - tt: rune-fireworks
            icon: icons/gear/rune-fireworks.png
            text: Superior Rune of Fireworks
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Coat
          icon: icons/gear/coat.png
          tt: d-coat
          subs:
          - tt: rune-fireworks
            icon: icons/gear/rune-fireworks.png
            text: Superior Rune of Fireworks
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Gloves
          icon: icons/gear/gloves.png
          tt: d-gloves
          subs:
          - tt: rune-fireworks
            icon: icons/gear/rune-fireworks.png
            text: Superior Rune of Fireworks
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Leggings
          icon: icons/gear/leggings.png
          tt: d-leggings
          subs:
          - tt: rune-fireworks
            icon: icons/gear/rune-fireworks.png
            text: Superior Rune of Fireworks
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Boots
          icon: icons/gear/boots.png
          tt: d-boots
          subs:
          - tt: rune-fireworks
            icon: icons/gear/rune-fireworks.png
            text: Superior Rune of Fireworks
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
    - blocks:
      - items:
        - name: Diviner's
          slot: Backpiece
          icon: icons/gear/backpiece.png
          tt: d-backpiece
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Accessory
          icon: icons/gear/accessory-1.png
          tt: d-accessory-1
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Accessory
          icon: icons/gear/accessory-2.png
          tt: d-accessory-2
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Amulet
          icon: icons/gear/amulet.png
          tt: d-amulet
          subs: []
        - name: Diviner's
          slot: Ring
          icon: icons/gear/ring-1.png
          tt: d-ring-1
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's
          slot: Ring
          icon: icons/gear/ring-2.png
          tt: d-ring-2
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Relic of the Claw
          slot: Relic
          icon: icons/gear/relic-claw.png
          tt: relic-claw
          subs: []
    - blocks:
      - heading: Primary Weapon Set
      - items:
        - name: Diviner's Sword
          slot: Main Hand
          icon: icons/gear/sword.png
          tt: sword
          subs:
          - tt: sigil-celerity-superior
            icon: icons/gear/sigil-celerity.png
            text: Superior Sigil of Celerity
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Diviner's Warhorn
          slot: Off Hand
          icon: icons/gear/warhorn.png
          tt: warhorn
          subs:
          - tt: sigil-celerity-major
            icon: icons/gear/sigil-celerity-major.png
            text: Major Sigil of Celerity
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
      - heading: Other Items
      - items:
        - name: Food
          slot: null
          icon: icons/gear/food-steak.png
          tt: null
          subs:
          - tt: food-steak
            icon: icons/gear/food-steak.png
            text: Cilantro Lime Sous-Vide Steak
        - name: Utility
          slot: null
          icon: icons/gear/sharpening-stone.png
          tt: null
          subs:
          - tt: sharpening-stone
            icon: icons/gear/sharpening-stone.png
            text: Superior Sharpening Stone
  - num: '#3'
    label: Pre-cast
    columns:
    - blocks:
      - items:
        - name: Helm
          slot: null
          icon: icons/gear/slot-head.png
          tt: null
          subs: []
        - name: Shoulders
          slot: null
          icon: icons/gear/slot-shoulder.png
          tt: null
          subs: []
        - name: Coat
          slot: null
          icon: icons/gear/slot-chest.png
          tt: null
          subs: []
        - name: Gloves
          slot: null
          icon: icons/gear/slot-hand.png
          tt: null
          subs: []
        - name: Leggings
          slot: null
          icon: icons/gear/slot-leg.png
          tt: null
          subs: []
        - name: Boots
          slot: null
          icon: icons/gear/slot-feet.png
          tt: null
          subs: []
    - blocks:
      - items:
        - name: Backpiece
          slot: null
          icon: icons/gear/slot-back.png
          tt: null
          subs: []
        - name: Accessory
          slot: null
          icon: icons/gear/slot-accessory-bear.png
          tt: null
          subs: []
        - name: Accessory
          slot: null
          icon: icons/gear/slot-accessory-cube.png
          tt: null
          subs: []
        - name: Amulet
          slot: null
          icon: icons/gear/slot-amulet.png
          tt: null
          subs: []
        - name: Ring
          slot: null
          icon: icons/gear/slot-ring-left.png
          tt: null
          subs: []
        - name: Ring
          slot: null
          icon: icons/gear/slot-ring-right.png
          tt: null
          subs: []
        - name: Relic of the Director
          slot: Relic
          icon: icons/gear/relic-director.png
          tt: relic-director
          subs: []
    - blocks:
      - heading: Primary Weapon Set
      - items:
        - name: Longbow
          slot: Two Handed
          icon: icons/gear/longbow.png
          tt: longbow
          subs: []
      - heading: Other Items
      - items:
        - name: Food
          slot: null
          icon: icons/gear/food-steak.png
          tt: null
          subs:
          - tt: food-steak
            icon: icons/gear/food-steak.png
            text: Cilantro Lime Sous-Vide Steak
        - name: Utility
          slot: null
          icon: icons/gear/sharpening-stone.png
          tt: null
          subs:
          - tt: sharpening-stone
            icon: icons/gear/sharpening-stone.png
            text: Superior Sharpening Stone
  - num: '#4'
    label: Pre-cast
    columns:
    - blocks:
      - items:
        - name: Helm
          slot: null
          icon: icons/gear/slot-head.png
          tt: null
          subs: []
        - name: Shoulders
          slot: null
          icon: icons/gear/slot-shoulder.png
          tt: null
          subs: []
        - name: Coat
          slot: null
          icon: icons/gear/slot-chest.png
          tt: null
          subs: []
        - name: Gloves
          slot: null
          icon: icons/gear/slot-hand.png
          tt: null
          subs: []
        - name: Leggings
          slot: null
          icon: icons/gear/slot-leg.png
          tt: null
          subs: []
        - name: Boots
          slot: null
          icon: icons/gear/slot-feet.png
          tt: null
          subs: []
    - blocks:
      - items:
        - name: Backpiece
          slot: null
          icon: icons/gear/slot-back.png
          tt: null
          subs: []
        - name: Accessory
          slot: null
          icon: icons/gear/slot-accessory-bear.png
          tt: null
          subs: []
        - name: Accessory
          slot: null
          icon: icons/gear/slot-accessory-cube.png
          tt: null
          subs: []
        - name: Amulet
          slot: null
          icon: icons/gear/slot-amulet.png
          tt: null
          subs: []
        - name: Ring
          slot: null
          icon: icons/gear/slot-ring-left.png
          tt: null
          subs: []
        - name: Ring
          slot: null
          icon: icons/gear/slot-ring-right.png
          tt: null
          subs: []
        - name: Relic of the Brawler
          slot: Relic
          icon: icons/gear/relic-brawler.png
          tt: relic-brawler
          subs: []
    - blocks:
      - heading: Primary Weapon Set
      - items:
        - name: Staff
          slot: Two Handed
          icon: icons/gear/staff.png
          tt: staff
          subs: []
      - heading: Other Items
      - items:
        - name: Food
          slot: null
          icon: icons/gear/food-steak.png
          tt: null
          subs:
          - tt: food-steak
            icon: icons/gear/food-steak.png
            text: Cilantro Lime Sous-Vide Steak
        - name: Utility
          slot: null
          icon: icons/gear/sharpening-stone.png
          tt: null
          subs:
          - tt: sharpening-stone
            icon: icons/gear/sharpening-stone.png
            text: Superior Sharpening Stone
overview:
  updated: updated for the 11/10/2026 patch
  used_in:
  - Shattered Observatory CM
  - Nightmare CM
  boons:
  - icon: icons/overview/quickness.png
    text: '*Quickness*: ~90% - self'
  - icon: icons/overview/fury.png
    text: '*Fury*: ~100% - self, ~46% - group'
  - icon: icons/overview/might.png
    text: '*Might*: ~8 stacks - self'
  - icon: icons/gameplay/swiftness.png
    text: '*Swiftness*: ~100% - self'
  - icon: icons/overview/resolution.png
    text: '*Resolution*: ~25% - self'
  conditions:
  - icon: icons/overview/vulnerability.png
    text: '*Vulnerability*: ~12 stacks'
  - icon: icons/overview/bleeding.png
    text: '*Bleeding*: ~11 stacks'
  - icon: icons/status/weakness.png
    text: '*Weakness*: ~85%'
  - icon: icons/status/chilled.png
    text: '*Chilled*: ~60%'
  radar:
    stats:
    - name: Synergy
      value: 5
      description: Extremely powerful when utilize the synergy
    - name: Dps
      value: 5
      description: Highest damage output
    - name: Independence
      value: 3
      description: Can survive for a little while without healer and self-provide necessary boons
    - name: Crowd control
      value: 1
      description: Little to none CC available options
    - name: Achieving mastery
      value: 5
      description: Extremely easy to reach full potential
  note: <b>Synergy:</b> works great with other {{soulbeast}}. With the {{leader-of-the-pack}} trait used in the Static pre-cast,
    stances like {{one-wolf-pack}} also buff nearby allies, and Soulbeasts’ stances duration stackable.
build:
  layout: split
  options:
  - id: bo1
    label: '#1'
    small: Main
  options_aria: Build options
  template_button:
    show: true
    label: Build Template
  skills_note: |-
    - Replace {{frost-trap}} with {{signet-of-the-wild}} when the encounter requires you to kill adds (e.g. Arkk, MAMA).
    - After your precast, swap {{one-wolf-pack}} for {{strength-of-the-pack}} for extra DPS.
  pets_note: '- You can unmerge and swap to Carrion Devourer to use {{poisonous-cloud}} (F2) during encounter phasing for
    extra dps then merge back. Helpful for encounter like Ensolyss.'
  copy_build: '[&DQQeOSA/Nzp5AHkApQGlAbYAtQC1AKwBLhYuFi8GLwYAAAAAAAAAAAAAAAACMwAFAANn9wAAm/YAAOj2AAA=]'
  loading_label: Loading build…
  trait_options:
    title: Situational Trait Options
    entries:
    - key: predators-cunning
      text: Can be taken instead of {{essence-of-speed}} if boons are not a problem and you are playing Sword for a very slight
        DPS increase.
  defiance:
    title: Defiance Bar Damage
    columns:
    - Skill
    - Defiance Damage
    rows:
    - skill: '{{overbearing-smash}} (Hammer&nbsp;3)'
      damage: 100 {{cc:daze}}<span class="plus">+</span>follow‑up 125 {{cc:daze}}
    - skill: '{{thump}} (Hammer&nbsp;5)'
      damage: 200 {{cc:knockdown}}
    - skill: '{{path-of-scars}} (Axe&nbsp;4)'
      damage: 150 {{cc:pull}}
    - skill: '{{point-blank-shot}} (Longbow&nbsp;4)'
      damage: 150 {{cc:knockback}}
    - skill: '{{storm-spirit}}'
      damage: 200 {{cc:daze}}
    - skill: '{{winters-bite}} (Axe&nbsp;3)'
      damage: 33/s {{cnd:chilled}}<span class="plus">+</span>20/s {{cnd:weakness}}
    - skill: '{{sword-3}} (Sword&nbsp;3)'
      damage: 50/s {{cnd:immobile}}
    - skill: '{{unleashed-overbearing-smash}} (Hammer&nbsp;3)'
      damage: 33/s {{cnd:blinded}}
  side_note_anchor: situational-weapons
  route:
    title: Fractal Set-up Reference
    aria: Fractal set-up reference
    arrow_icon: icons/overview/soulbeast.png
    sections:
    - key: so
      title: Shattered Observatory CM
      mini_events:
      - left: 33.333
        delay: 0.97s
      bosses:
      - delay: 0s
        icon: icons/bosses/skorvald.png
        name: Skorvald
        consumables:
        - sigil-force
        - sigil-impact
        - food-steak
        - sharpening-stone
        - relic-dragonhunter
        bars:
        - we-heal-as-one
        - sic-em
        - storm-spirit
        - frost-trap
        - strength-of-the-pack
      - delay: 1.98s
        icon: icons/bosses/artsariiv.png
        name: Artsariiv
        consumables:
        - sigil-force
        - sigil-severance
        - food-steak
        - sharpening-stone
        - relic-dragonhunter
        bars:
        - we-heal-as-one
        - sic-em
        - storm-spirit
        - frost-trap
        - strength-of-the-pack
      - delay: 3.78s
        icon: icons/bosses/arkk.png
        name: Arkk
        consumables:
        - sigil-force
        - sigil-impact
        - food-steak
        - slaying-potion
        - relic-firework
        bars:
        - we-heal-as-one
        - sic-em
        - storm-spirit
        - signet-of-the-wild
        - strength-of-the-pack
    - key: nm
      title: Nightmare CM
      mini_events:
      - left: 33.333
        delay: 6.94s
      - left: 66.667
        delay: 9.14s
      bosses:
      - delay: 5.73s
        icon: icons/bosses/mama.png
        name: MAMA
        consumables:
        - sigil-force
        - sigil-impact
        - food-steak
        - slaying-potion
        - relic-firework
        bars:
        - we-heal-as-one
        - sic-em
        - storm-spirit
        - signet-of-the-wild
        - strength-of-the-pack
      - delay: 7.95s
        icon: icons/bosses/siax.png
        name: Siax
        consumables:
        - sigil-force
        - sigil-serpent-slaying
        - food-steak
        - slaying-potion
        - relic-dragonhunter
        bars:
        - we-heal-as-one
        - sic-em
        - storm-spirit
        - frost-trap
        - strength-of-the-pack
      - delay: 10.17s
        icon: icons/bosses/ensolyss.png
        name: Ensolyss
        consumables:
        - sigil-force
        - sigil-serpent-slaying
        - food-steak
        - slaying-potion
        - relic-dragonhunter
        bars:
        - we-heal-as-one
        - sic-em
        - storm-spirit
        - frost-trap
        - strength-of-the-pack
side_cards:
- title: Relic of Fireworks Skills
  description: '{{relic-firework|icon=icons/gameplay/relic-firework.png}} activates when you use a skill with a recharge of
    20 seconds or longer.'
  items:
  - '{{worldly-impact}} (F3)'
  - '{{thump}}/{{unleashed-thump}} (Hammer&nbsp;5)'
  - '{{whirling-defense}} (Axe&nbsp;5)'
  - '{{barrage}} (Longbow&nbsp;5)'
rotation:
  warning: Golem rotations from Raids are generally suboptimal in Fractals due to being optimized for sustained DPS. In Fractals
    players need to adapt their rotation to the amount of time a group needs to finish a phase or specific burst windows like
    {{exposed}}.
  loadout_aria: Burst relic loadout
  burst_note: '**Note:** {{bite}} F1 and {{maul}} F2 should be used off-cooldown.<br>You can use {{storm-spirit}} off-cooldown
    as well but make sure it is available when preparing to do Burst Loop.'
  burst_note_icon: false
  loadouts:
  - key: dh
    label: Relic of the Dragonhunter
    current: true
    sections:
    - title: Burst
      steps:
      - '{{storm-spirit}}'
      - '{{frost-trap}} (Optional if you already Pre-trap)'
      - '{{worldly-impact}} F3 + {{sic-em}}'
      - '{{bite}} F1'
      - '{{unleashed-savage-shock-wave}} 4'
      - '{{maul}} F2'
      - '{{unleashed-wild-swing}} 2'
      - '{{weapon-swap}}'
      - '{{path-of-scars}} 4 → {{winters-bite}} 3 → {{splitblade}} 2'
      - '{{frost-trap}}'
      - '{{whirling-defense}} 5'
      loops:
      - title: Axe/Axe Loop
        steps:
        - Auto Attack x2
        - '{{splitblade}} 2'
        - Auto Attack
        - '{{winters-bite}} 3'
        - Auto Attack x2
        - '{{path-of-scars}} 4 → {{splitblade}} 2'
      - title: Hammer Loop
        steps:
        - '{{unleashed-savage-shock-wave}} 4 → {{unleashed-wild-swing}} 2 → {{unleashed-thump}} 5'
        - '{{storm-spirit}}'
        - Auto Attack Chain x3
        - '{{unleashed-wild-swing}} 2 → {{overbearing-smash}} 3'
        - Auto Attack Chain x2
        final_step: Burst Loop
  - key: firework
    label: Relic of Firework
    sections:
    - title: Burst
      steps:
      - '{{storm-spirit}}'
      - '{{worldly-impact}} F3 + {{sic-em}}'
      - '{{bite}} F1'
      - '{{unleashed-savage-shock-wave}} 4'
      - '{{maul}} F2'
      - '{{unleashed-wild-swing}} 2'
      - '{{weapon-swap}}'
      - '{{path-of-scars}} 4 → {{winters-bite}} 3 → {{splitblade}} 2'
      - '{{whirling-defense}} 5'
      loops:
      - title: Axe/Axe Loop
        steps:
        - Auto Attack x2
        - '{{splitblade}} 2'
        - Auto Attack
        - '{{winters-bite}} 3'
        - Auto Attack x2
        - '{{path-of-scars}} 4 → {{splitblade}} 2'
      - title: Hammer Loop
        steps:
        - '{{unleashed-savage-shock-wave}} 4 → {{unleashed-wild-swing}} 2 → {{unleashed-thump}} 5'
        - '{{storm-spirit}}'
        - Auto Attack Chain x3
        - '{{unleashed-wild-swing}} 2 → {{overbearing-smash}} 3'
        - Auto Attack Chain x2
        final_step: Burst Loop
  precasting:
    title: Pre-casting
    aria: Pre-casting setup
    presets:
    - key: pug
      label: Pug
      note: '**Note:** Equip {{strength-of-the-pack}} as your Elite Skill and only use it when starting the fight.'
      blocks:
      - type: steps
        items:
        - '{{call-of-the-wild}} 5 → {{mistlock-singularity}} → {{call-of-the-wild}} 5'
      - type: steps
        start: 2
        items:
        - '{{scepter-of-thorn}} → {{mad-king-cackle}} 2 → {{leave-transform}} + {{beastmode}} F5'
      - type: steps
        start: 3
        items:
        - '**Swap** to {{relic-director}} template → {{we-heal-as-one}}'
        - '**Swap** to {{relic-brawler}} template → {{ancestral-grace}} Staff&nbsp;3'
      - type: tip
        text: '*Tip: You can move your cursor on top of your health pool UI to snap your skillshots on top of you.*'
      - type: steps
        start: 5
        items:
        - '**Swap** to {{relic-firework|Relic of Fireworks}} / {{relic-dragonhunter}} template.'
      - type: video
        url: https://www.youtube-nocookie.com/embed/HBjGCuwAZEQ
        title: Pug precasting video
    - key: static
      label: Static
      current: true
      note: '**Note:** Equip {{one-wolf-pack}} as your Elite Skill.'
      blocks:
      - type: steps
        items:
        - Start **Unmerged** with {{relic-claw}} template + {{leader-of-the-pack}} trait.
        - '{{call-of-the-wild}} 5 + {{one-wolf-pack}} → {{mistlock-singularity}} → {{one-wolf-pack}} + {{call-of-the-wild}}
          5'
        - '{{endless-choya-piñata-tonic}} / {{unbreakable-choir-bell}} → **Swap** to {{oppressive-superiority}} trait → {{return}}'
        - '{{scepter-of-thorn}} → {{mad-king-cackle}} 2 → {{leave-transform}} + {{beastmode}} F5'
      - type: steps
        start: 5
        items:
        - '**Swap** to {{relic-director}} template → {{we-heal-as-one}}'
        - '**Swap** to {{relic-brawler}} template → {{ancestral-grace}} Staff&nbsp;3'
      - type: tip
        text: '*Tip: You can move your cursor on top of your health pool UI to snap your skillshots on top of you.*'
      - type: steps
        start: 7
        items:
        - '**Swap** to {{relic-firework|Relic of Fireworks}} / {{relic-dragonhunter}} template.'
      - type: video
        url: https://www.youtube-nocookie.com/embed/GGjcKZOUI0k
        title: Static precasting video
---

[[build-header]]

## Overview { .section-divider }

[[overview]]

The <img class="inline-icon" src="../../icons/overview/soulbeast.png" alt="">{{text:skill|Power Soulbeast}} is a strong Power Dps build offering:

- Very high burst damage thanks to {{sic-em}}.
- Strong party buff with {{one-wolf-pack}}.
- Strong reflect capabilities with {{whirling-defense}}, which comes in handy on several encounters (e.g. Artsariiv, Arkk).

The build is rather self-sufficient due to:

- Personal {{quickness}} from {{live-fast}}.
- Boon extension from {{essence-of-speed}}, {{we-heal-as-one}} and {{resounding-timbre}} with {{sic-em}}.

This build benefits from slaying potions and slaying sigils such as {{slaying-potion}} and {{sigil-serpent-slaying}}.


## Equipment { .section-divider }

[[gear]]


## Build { .section-divider }

[[build-layout]]


## Gameplay { .section-divider }

[[side-cards]]

<img class="inline-icon" src="../../icons/overview/soulbeast.png" alt="">{{text:skill|Power Soulbeast}} focuses on fitting damage into the 10 second burst window of {{sic-em}}. Stack these modifiers:

- {{twice-as-vicious}} is gained for 10 seconds after using any hard CC skill. See the Defiance Bar Damage table above.
- {{lesser-sic-em}} is cast on your target when you hit with a Beast skill through {{go-for-the-throat}}, giving you the same damage bonus for 8 seconds.
- {{loud-whistle}} is active while you are above 90% health, increasing your pet’s strike damage.
- {{relic-dragonhunter}} or {{relic-firework|icon=icons/gameplay/relic-firework.png}} — take Dragonhunter when your trap can trigger it, otherwise Firework with the skills listed below.

You want to **always** be in {{beastmode}} when dealing damage. A lot of attributes and modifiers are tied to it. Besides manually using {{leave-beastmode}}, you will get kicked out of {{beastmode}} when your {{text:skill|Rigorous Certainty}} granted by {{mistlock-singularity}} activates.

For your {{sic-em}} burst make sure you are in {{beastmode}} and, if possible, have all of the modifiers mentioned above. On top of that it is beneficial to align the burst with moments where the target takes increased damage, for example when {{exposed}} or {{stun}} are present on the target. {{text:cc|Stun}} increases your damage dealt when playing with {{sigil-impact}}. Your skills will also deal slightly more damage when hitting on a weapon set with Axe or Sword due to {{strider-strength}}.


## Rotation { .section-divider }

[[rotation]]
