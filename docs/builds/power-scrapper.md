---
layout: build
icon: gw2/scrapper
title: Power Scrapper
header_icon: icons/scrapper.svg
subtitle: Power Damage Build
body_class: scrapper-page
gear:
  art: assets/scrapper-art.png
  art_alt: Scrapper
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
  - title: Relic Note
    anchor: relic
    match: Relic of Bloodstone
    body: '- Swap to {{relic-firework|Relic of Fireworks}} if you want to kill small adds faster. (e.g. Kinfall CM, Solidary
      Throne CM).'
  - title: Impact Sigil Note
    anchor: sigil
    when: '#1'
    body: '- Swap to {{sigil-night}} for Dark AI, {{sigil-demon-slaying}} at Eparch/The Eternal Tyrant, or {{sigil-icebrood-slaying}}
      for Kinfall.'
  - title: Force Sigil Note
    anchor: sigil-force
    when: '#1'
    group: Primary Weapon Set
    item: Berserker's Hammer
    body: '- Swap to {{sigil-severance}} for Dark AI.'
  - title: Utility Note
    anchor: utility
    body: '- Swap to {{potion-demon}} at Eparch/The Eternal Tyrant or {{potion-icebrood}} for Kinfall.'
  stats:
  - label: Power
    value: '4238'
  - label: Tool Belt Recharge Rate
    value: '0'
  - label: Toughness
    value: '1225'
  - label: Armor
    value: '2399'
  - label: Vitality
    value: '1742'
  - label: Health
    value: '23342'
  - label: Precision
    value: '1852'
  - label: Critical Chance
    value: 100.57%
  - label: Ferocity
    value: '1759'
  - label: Critical Damage
    value: 267.3%
  - label: Condition Damage
    value: '750'
  - label: Healing Power
    value: '0'
  - label: Expertise
    value: '0'
  - label: Condition Duration
    value: 0%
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
          stat: 1077
          subs:
          - tt: rune-dragonhunter
            icon: icons/gear/rune-dragonhunter.png
            text: Superior Rune of the Dragonhunter
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Shoulders
          icon: icons/gear/shoulders.png
          tt: b-shoulders
          stat: 1077
          subs:
          - tt: rune-dragonhunter
            icon: icons/gear/rune-dragonhunter.png
            text: Superior Rune of the Dragonhunter
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Coat
          icon: icons/gear/coat.png
          tt: b-coat
          stat: 1077
          subs:
          - tt: rune-dragonhunter
            icon: icons/gear/rune-dragonhunter.png
            text: Superior Rune of the Dragonhunter
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Gloves
          icon: icons/gear/gloves.png
          tt: b-gloves
          stat: 1077
          subs:
          - tt: rune-dragonhunter
            icon: icons/gear/rune-dragonhunter.png
            text: Superior Rune of the Dragonhunter
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Dragon's
          slot: Leggings
          icon: icons/gear/leggings.png
          tt: dr-leggings
          stat: 1697
          subs:
          - tt: rune-dragonhunter
            icon: icons/gear/rune-dragonhunter.png
            text: Superior Rune of the Dragonhunter
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Boots
          icon: icons/gear/boots.png
          tt: b-boots
          stat: 1077
          subs:
          - tt: rune-dragonhunter
            icon: icons/gear/rune-dragonhunter.png
            text: Superior Rune of the Dragonhunter
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
    - blocks:
      - items:
        - name: Dragon's
          slot: Backpiece
          icon: icons/gear/backpiece.png
          tt: sc-backpiece
          stat: 1697
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Dragon's
          slot: Accessory
          icon: icons/gear/accessory-1.png
          tt: sc-accessory-1
          stat: 1697
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Accessory
          icon: icons/gear/accessory-2.png
          tt: sc-accessory-2
          stat: 1077
          subs:
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
        - name: Berserker's
          slot: Amulet
          icon: icons/gear/amulet.png
          tt: sc-amulet
          stat: 1077
          subs: []
        - name: Dragon's
          slot: Ring
          icon: icons/gear/ring-1.png
          tt: sc-ring-1
          stat: 1697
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
        - name: Dragon's
          slot: Ring
          icon: icons/gear/ring-2.png
          tt: sc-ring-2
          stat: 1697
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
        - name: Relic of Bloodstone
          slot: Relic
          icon: icons/gear/relic-bloodstone.png
          tt: relic-bloodstone
          subs: []
    - blocks:
      - heading: Primary Weapon Set
      - items:
        - name: Berserker's Hammer
          slot: Main Hand
          icon: icons/gear/hammer.png
          tt: hammer
          stat: 1077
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
        - name: Berserker's Hammer
          slot: Main Hand
          icon: icons/gear/hammer.png
          tt: hammer
          stat: 1077
          subs:
          - tt: sigil-force
            icon: icons/gear/sigil-force.png
            text: Superior Sigil of Force
          - tt: sigil-bloodlust
            icon: icons/gear/sigil-bloodlust.png
            text: Superior Sigil of Bloodlust
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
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
    info: Must use the same Ascended Bloodlust Hammer as the Main Build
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
        - name: Diviner's Short Bow
          slot: Main Hand
          icon: icons/gear/shortbow.png
          tt: shortbow
          subs:
          - tt: sigil-celerity-major
            icon: icons/gear/sigil-celerity-major.png
            text: Major Sigil of Celerity
          - tt: sigil-celerity-superior
            icon: icons/gear/sigil-celerity.png
            text: Superior Sigil of Celerity
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
      - heading: Secondary Weapon Set
      - items:
        - name: Berserker's Hammer
          slot: Main Hand
          icon: icons/gear/hammer.png
          tt: hammer
          stat: 1077
          subs:
          - tt: sigil-force
            icon: icons/gear/sigil-force.png
            text: Superior Sigil of Force
          - tt: sigil-bloodlust
            icon: icons/gear/sigil-bloodlust.png
            text: Superior Sigil of Bloodlust
          - tt: infusion-mighty
            icon: icons/gear/infusion-mighty.png
            text: Mighty +9 Agony Infusion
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
build:
  layout: single
  template_button:
    show: false
  skills_note: |-
    - Swap {{a-e-d}} to {{medic-gyro}} and {{supply-crate}} to {{artillery-barrage}} for Dark AI.
    - Swap {{bomb-kit}} to {{shredder-gyro}} if you want to kill small adds faster. (e.g. Kinfall CM, Solidary Throne CM).
  copy_build: '[&DQMGOyYfKz0qDyoPhgCGAAcBBwEmASYBiQGJAQAAAAAAAAAAAAAAAAAAAAABMwAA]'
  loading_label: Loading build…
  trait_options:
    title: Situational Trait Options
    entries:
    - key: mass-momentum
      text: Situationally taken to provide {{plain:stability}}. In fast groups it is played as a DPS increase to increase
        uptime on {{object-in-motion}}.
  defiance:
    title: Defiance Bar Damage
    columns:
    - Skill
    - Defiance Damage
    rows:
    - skill: '{{thunderclap}} (Hammer)'
      damage: 100 {{cc:stun|icon=icons/status/stun.png}}
    - skill: '{{static-shock}} (A.E.D. Toolbelt)'
      damage: 200 {{cc:stun|icon=icons/status/stun.png}}
    - skill: '{{galvanic-bomb}} (Bomb Kit)'
      damage: 100 {{cc:daze}}
    - skill: '{{magnetic-bomb}} (Bomb Kit)'
      damage: 150 {{cc:knockdown}}
    - skill: '{{big-ol-bomb}} (Bomb Kit)'
      damage: 300 {{cc:knockdown}}
    - skill: '{{throw-mine}} (Utility)'
      damage: 200 {{cc:stun|icon=icons/status/stun.png}}
    - skill: '{{supply-crate}} (Alternate Elite)'
      damage: 200 {{cc:stun|icon=icons/status/stun.png}}
rotation:
  warning: Golem rotations from Raids are generally suboptimal in Fractals due to being optimized for sustained DPS. In Fractals
    players need to adapt their rotation to the amount of time a group needs to finish a phase or specific burst windows like
    {{exposed}}.
  loadout_aria: Burst relic loadout
  burst_note: '**Note:** Always try to pre-trap {{throw-mine}} if possible'
  burst_note_icon: true
  loadouts:
  - key: bloodstone
    label: Relic of Bloodstone
    current: true
    sections:
    - title: Burst
      steps:
      - '{{throw-mine}} → {{mine-field}} → {{bomb-kit}}[[tip: Tip: place {{throw-mine}} away from the Boss while moving to
        it and **DO NOT** {{detonate}} yet]]'
      - '{{icon:big-ol-bomb|Big Ol'' Bomb}} 5 {{icon:magnetic-bomb}} 4 {{icon:fire-bomb}} 2 {{icon:galvanic-bomb}} 3 → {{detonate}}
        + {{detonate-mine-field}} → {{weapon-swap}}'
      - '{{icon:thunderclap}} 5 {{icon:electro-whirl}} 2 → {{grenade-barrage}} + {{grenade-kit}}'
      - '{{icon:shrapnel-grenade}} 2 {{icon:freeze-grenade}} 4 {{icon:poison-grenade}} 5 → {{weapon-swap}} → {{icon:positive-strike}}
        1 {{icon:negative-bash}} 1 {{icon:equalizing-blow}} 1 → {{bomb-kit}}'
      - '{{icon:static-shock}} F1 → {{icon:electro-whirl}} 2 → {{grenade-kit}} → {{icon:shrapnel-grenade}} 2'
    - title: Dark AI Early Reflect
      steps:
      - '{{icon:function-gyro}} F5 + {{detonate}} → {{throw-mine}}'
      - '{{icon:electro-whirl}} 2 (Reflect) - ***MOST IMPORTANT PART***'
      - '{{grenade-kit}} → {{icon:shrapnel-grenade}} 2 {{icon:freeze-grenade}} 4 {{icon:poison-grenade}} 5 → {{mine-field}}
        + {{bomb-kit}}'
      - '{{icon:big-ol-bomb|Big Ol'' Bomb}} 5 {{icon:magnetic-bomb}} 4 {{icon:fire-bomb}} 2 {{icon:galvanic-bomb}} 3 → {{grenade-barrage}}
        + {{detonate-mine-field}} → {{weapon-swap}}'
      - '{{medic-gyro}} → {{supply-crate}} / {{artillery-barrage}} → {{icon:thunderclap}} 5 {{icon:electro-whirl}} 2 → {{grenade-kit}}'
      - '{{icon:shrapnel-grenade}} 2 {{icon:freeze-grenade}} 4 {{icon:poison-grenade}} 5 → {{weapon-swap}}'
      - '{{icon:electro-whirl}} 2 (Reflect) - ***MOST IMPORTANT PART***'
  precasting:
    title: Pre-casting
    note: '**Note:** {{warband-support}} is an Elite skill from Charr'
    blocks:
    - type: steps
      items:
      - Start with {{relic-claw}} Template  {{warband-support}}
      - '{{warband-support}}+{{fire-elemental-powder}}+{{ogre-pet-whistle}}+{{raven-spirit-shadow}} → {{mistlock-singularity}}
        → **Swap** to {{supply-crate}}'
      - '{{scepter-of-thorn}} → {{mad-king-cackle}} 2 → {{leave-transform}}[[tip: Tip: Be careful not to double tapping {{leave-transform}}
        as it will swap you back to the other Hammer]]'
      - '**Swap** to {{relic-bloodstone}} Template'
---

[[build-header]]

## Overview { .section-divider }

The <img class="inline-icon" src="../../icons/overview/scrapper.png" alt="">{{text:skill|Power Scrapper}} is a strong offensive class. It offers:

- High initial burst and strong sustained damage
- A large amount of crowd control
- Group support with high {{plain:vulnerability}} uptime, around 13 stacks of {{plain:might}} and some {{plain:protection}}.
- The ability to boonstrip with {{plain:detonate}} when running {{throw-mine}}

The build benefits from slaying potions such as {{plain:icebrood-potion}} or {{plain:demon-potion}} and {{sigil-icebrood-slaying}} or {{sigil-demon-slaying}} or {{sigil-night}}.

<img class="inline-icon" src="../../icons/overview/scrapper.png" alt="">{{text:skill|Power Scrapper}} is used in Dark AI Early Reflect, Lonely Tower CM, Solidary Throne CM, Kinfall CM.


## Equipment { .section-divider }

[[gear]]


## Build { .section-divider }

[[build-layout]]


## Gameplay { .section-divider }

<img class="inline-icon" src="../../icons/overview/scrapper.png" alt="">{{text:skill|Power Scrapper}} has two style of dealing damage, one is related to {{bomb-kit}} and {{relic-bloodstone}} which basically use Bomb skills in every 20 seconds to maximize the relic buff and the other one is {{shredder-gyro}} with {{relic-fireworks}} which is priority based. It also tries to ensure high uptime on several modifiers to increase its damage:

- {{object-in-motion}} is active while you have {{plain:swiftness}}, {{plain:stability}}, and {{plain:superspeed}}. For each boon you have you will get a 5% multiplicative damage modifier.
- {{explosive-temper}} gives a stacking {{text:attr|Ferocity}} bonus up to 10 stacks when explosions hit your foe.
- {{relic-bloodstone}} is activated when you blast 4 combo field (2 from {{big-ol-bomb|Big Ol' Bomb}}, 1 from {{galvanic-bomb}} and 1 from {{throw-mine}})

There is one main skill combination you want to prioritize above all others and do almost off cooldown where possible, this is {{electro-whirl}} (Hammer&nbsp;2) into {{shrapnel-grenade}} ({{grenade-kit}}&nbsp;2) combo. Additionally, make sure to try to maintain the uptime of the Traits and Relic listed above to increase your damage as much as possible.


## Rotation { .section-divider }

[[rotation]]
