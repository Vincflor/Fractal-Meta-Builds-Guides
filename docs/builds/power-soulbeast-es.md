---
layout: build
icon: gw2/soulbeast
title: Power Soulbeast
header_icon: icons/soulbeast.svg
subtitle: Configuración de daño de poder
lang_label: Idioma
languages:
- label: Inglés
  url: ../power-soulbeast/
- label: Español
  url: ../power-soulbeast-es/
  current: true
base_slug: power-soulbeast
build:
  layout: split
  options:
  - id: bo1
    label: '#1'
    small: Principal
  options_aria: Opciones de la build
  template_button:
    show: true
    label: Plantilla de build
    copied_label: ¡Copiado!
    failed_label: Error al copiar
  skills_note: |-
    - Cambia {{frost-trap}} por {{signet-of-the-wild}} cuando el encuentro requiera eliminar enemigos adicionales (por ejemplo, Arkk o MAMA).
    - Después de la preparación previa, cambia {{one-wolf-pack}} por {{strength-of-the-pack}} para infligir más DPS.
  pets_note: '- Puedes separarte de tu mascota y cambiar a Devourer carroñero para usar {{poisonous-cloud}} (F2) durante las
    fases del encuentro para infligir más daño y luego volver a fusionarte. Es útil en encuentros como Ensolyss.'
  copy_build: '[&DQQeOSA/Nzp5AHkApQGlAbYAtQC1AKwBLhYuFi8GLwYAAAAAAAAAAAAAAAACMwAFAANn9wAAm/YAAOj2AAA=]'
  loading_label: Cargando la build…
  trait_options:
    title: Opciones de rasgos situacionales
    entries:
    - key: predators-cunning
      text: Se puede elegir en lugar de {{essence-of-speed}} si las bendiciones no son un problema y juegas con espada, para
        obtener un aumento de DPS muy pequeño.
  defiance:
    title: Daño a la barra de desafío
    columns:
    - Habilidad
    - Daño de desafío
    rows:
    - skill: '{{overbearing-smash}} (Martillo&nbsp;3)'
      damage: 100 {{cc:daze|Aturdimiento}}<span class="plus">+</span>seguimiento 125 {{cc:daze|Aturdimiento}}
    - skill: '{{thump}} (Martillo&nbsp;5)'
      damage: 200 {{cc:knockdown|Derribo}}
    - skill: '{{path-of-scars}} (Hacha&nbsp;4)'
      damage: 150 {{cc:pull|Atracción}}
    - skill: '{{point-blank-shot}} (Arco largo&nbsp;4)'
      damage: 150 {{cc:knockback|Lanzamiento}}
    - skill: '{{storm-spirit}}'
      damage: 200 {{cc:daze|Aturdimiento}}
    - skill: '{{winters-bite}} (Hacha&nbsp;3)'
      damage: 33/s {{cnd:chilled|Refrigeración}}<span class="plus">+</span>20/s {{cnd:weakness|Debilidad}}
    - skill: '{{sword-3}} (Espada&nbsp;3)'
      damage: 50/s {{cnd:immobile|Inmovilización}}
    - skill: '{{unleashed-overbearing-smash}} (Martillo&nbsp;3)'
      damage: 33/s {{cnd:blinded|Ceguera}}
  side_note_anchor: situational-weapons
side_cards:
- title: Habilidades de la reliquia de Firework
  description: '{{relic-firework|icon=icons/gameplay/relic-firework.png}} se activa al usar una habilidad con una recarga
    de 20 segundos o más.'
  items:
  - '{{worldly-impact}} (F3)'
  - '{{thump}}/{{unleashed-thump}} (Martillo&nbsp;5)'
  - '{{whirling-defense}} (Hacha&nbsp;5)'
  - '{{barrage}} (Arco largo&nbsp;5)'
rotation:
  warning: Las rotaciones de golem de las incursiones suelen ser subóptimas en fractales, ya que están optimizadas para DPS
    sostenido. En fractales hay que adaptar la rotación al tiempo que el grupo necesita para completar una fase o a ventanas
    de ráfaga concretas, como {{exposed}}.
  loadout_aria: Configuración de reliquia para la ráfaga
  burst_note: '**Nota:** {{bite}} F1 y {{maul}} F2 debe usarse en cuanto se recargue.<br>También puedes usar {{storm-spirit}}
    en cuanto se recargue, pero asegúrate de tenerla disponible antes de preparar el bucle de ráfaga.'
  burst_note_icon: false
  loadouts:
  - key: dh
    label: Reliquia del Cazadragones
    current: true
    sections:
    - title: Ráfaga
      steps:
      - '{{storm-spirit}}'
      - '{{frost-trap}} (Opcional si ya colocaste la trampa antes)'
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
      - title: Bucle de hacha/hacha
        steps:
        - Ataque automático x2
        - '{{splitblade}} 2'
        - Ataque automático
        - '{{winters-bite}} 3'
        - Ataque automático x2
        - '{{path-of-scars}} 4 → {{splitblade}} 2'
      - title: Bucle de martillo
        steps:
        - '{{unleashed-savage-shock-wave}} 4 → {{unleashed-wild-swing}} 2 → {{unleashed-thump}} 5'
        - '{{storm-spirit}}'
        - Cadena de ataques automáticos x3
        - '{{unleashed-wild-swing}} 2 → {{overbearing-smash}} 3'
        - Cadena de ataques automáticos x2
        final_step: Bucle de ráfaga
  - key: firework
    label: Reliquia de Firework
    sections:
    - title: Ráfaga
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
      - title: Bucle de hacha/hacha
        steps:
        - Ataque automático x2
        - '{{splitblade}} 2'
        - Ataque automático
        - '{{winters-bite}} 3'
        - Ataque automático x2
        - '{{path-of-scars}} 4 → {{splitblade}} 2'
      - title: Bucle de martillo
        steps:
        - '{{unleashed-savage-shock-wave}} 4 → {{unleashed-wild-swing}} 2 → {{unleashed-thump}} 5'
        - '{{storm-spirit}}'
        - Cadena de ataques automáticos x3
        - '{{unleashed-wild-swing}} 2 → {{overbearing-smash}} 3'
        - Cadena de ataques automáticos x2
        final_step: Bucle de ráfaga
  precasting:
    title: Preparación previa
    aria: Preparación previa
    presets:
    - key: pug
      label: Grupo aleatorio
      note: '**Nota:** Equipa {{strength-of-the-pack}} como habilidad de élite y úsala únicamente al iniciar el combate.'
      blocks:
      - type: steps
        items:
        - '{{call-of-the-wild}} 5 → *Mistlock Singularity* → {{call-of-the-wild}} 5'
      - type: steps
        start: 2
        items:
        - '{{scepter-of-thorn}} → {{mad-king-cackle}} 2 → {{leave-transform}} + {{beastmode}} F5'
      - type: steps
        start: 3
        items:
        - '**Cambia** a {{relic-director}} de plantilla → {{we-heal-as-one}}'
        - '**Cambia** a {{relic-brawler}} de plantilla → {{ancestral-grace}} Báculo&nbsp;3'
      - type: tip
        text: '*Consejo: puedes colocar el cursor sobre la interfaz de la barra de salud para dirigir tus habilidades hacia
          tu posición.*'
      - type: steps
        start: 5
        items:
        - '**Cambia** a {{relic-firework|Relic of Fireworks}} / {{relic-dragonhunter}} de plantilla.'
      - type: video
        url: https://www.youtube-nocookie.com/embed/HBjGCuwAZEQ
        title: Vídeo de preparación previa para grupos aleatorios
    - key: static
      label: Grupo estático
      current: true
      note: '**Nota:** Equipa {{one-wolf-pack}} como habilidad de élite.'
      blocks:
      - type: steps
        items:
        - Comienza **sin fusionarte**, con la plantilla de {{relic-claw}} y el rasgo {{leader-of-the-pack}}.
        - '{{call-of-the-wild}} 5 + {{one-wolf-pack}} → *Mistlock Singularity* → {{one-wolf-pack}} + {{call-of-the-wild}}
          5'
        - '{{endless-choya-piñata-tonic}} / {{unbreakable-choir-bell}} → **Cambia** a {{oppressive-superiority}} rasgo → {{return}}'
        - '{{scepter-of-thorn}} → {{mad-king-cackle}} 2 → {{leave-transform}} + {{beastmode}} F5'
      - type: steps
        start: 5
        items:
        - '**Cambia** a {{relic-director}} de plantilla → {{we-heal-as-one}}'
        - '**Cambia** a {{relic-brawler}} de plantilla → {{ancestral-grace}} Báculo&nbsp;3'
      - type: tip
        text: '*Consejo: puedes colocar el cursor sobre la interfaz de la barra de salud para dirigir tus habilidades hacia
          tu posición.*'
      - type: steps
        start: 7
        items:
        - '**Cambia** a {{relic-firework|Relic of Fireworks}} / {{relic-dragonhunter}} de plantilla.'
      - type: video
        url: https://www.youtube-nocookie.com/embed/GGjcKZOUI0k
        title: Vídeo de preparación previa para grupo estático
---

[[build-header]]

## Resumen { .section-divider }

La configuración <img class="inline-icon" src="../../icons/overview/soulbeast.png" alt="">{{text:skill|Power Soulbeast}} es una build de DPS que ofrece:

- Daño de ráfaga muy alto gracias a {{sic-em}}.
- Una mejora potente para el grupo con {{one-wolf-pack}}.
- Gran capacidad para reflejar proyectiles con {{whirling-defense}}, algo muy útil en varios encuentros (por ejemplo, Artsariiv y Arkk).

La build es bastante autosuficiente gracias a:

- {{quickness}} personal proporcionada por {{live-fast}}.
- Extiende las bendiciones con {{essence-of-speed}}, {{we-heal-as-one}} y {{resounding-timbre}} junto con {{sic-em}}.

Esta build se beneficia de pociones y sellos de exterminio, como {{slaying-potion}} y {{sigil-serpent-slaying}}.


## Equipamiento { .section-divider }

[[gear]]


## Configuración { .section-divider }

[[build-layout]]


## Jugabilidad { .section-divider }

[[side-cards]]

<img class="inline-icon" src="../../icons/overview/soulbeast.png" alt="">{{text:skill|Power Soulbeast}} se centra en concentrar el daño en la ventana de ráfaga de 10 segundos de {{sic-em}}. Acumula estos modificadores:

- {{twice-as-vicious}} se obtiene durante 10 segundos tras usar cualquier habilidad de control fuerte. Consulta la tabla de daño a la barra de desafío.
- {{lesser-sic-em}} se aplica al objetivo al golpearlo con una habilidad de Bestia gracias a {{go-for-the-throat}}, lo que te otorga la misma bonificación de daño durante 8 segundos.
- {{loud-whistle}} está activa mientras tengas más del 90 % de salud y aumenta el daño de impacto de tu mascota.
- {{relic-dragonhunter}} o {{relic-firework|icon=icons/gameplay/relic-firework.png}} — elige Dragonhunter cuando tu trampa pueda activarla; de lo contrario, usa Firework con las habilidades indicadas abajo.

Procura estar **siempre** en {{beastmode}} al infligir daño, ya que muchas estadísticas y bonificaciones dependen de ello. Además de salir manualmente con {{leave-beastmode}}, también saldrás automáticamente de {{beastmode}} cuando se active tu {{text:skill|Certeza rigurosa}} otorgada por {{mistlock-singularity}}.

Para tu {{sic-em}} asegúrate de estar en {{beastmode}} y, si es posible, tener todos los modificadores anteriores. También conviene sincronizar la ráfaga con momentos en los que el objetivo reciba más daño, por ejemplo cuando tenga {{exposed}} o {{stun|Aturdimiento}} activos. {{text:cc|Aturdimiento}} aumenta el daño que infliges al jugar con {{sigil-impact}}. Tus habilidades también infligen un poco más de daño al golpear con un conjunto de armas de hacha o espada gracias a {{strider-strength}}.


## Rotación { .section-divider }

[[rotation]]
