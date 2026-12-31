---
icon: gw2/soulbeast
title: Power Soulbeast
---

<div class="build-header" markdown>

![](../icons/soulbeast.svg){ .build-icon }

# Power Soulbeast

Power Damage Build
{ .build-sub }

<div class="lang-select">
  <label for="lang">Language</label>
  <select id="lang" onchange="window.location.href=this.value">
    <option value="../power-soulbeast/" selected>English</option>
    <option value="../power-soulbeast-es/">Español</option>
  </select>
</div>

</div>

## Overview { .section-divider }

<div class="sb">
  <section>
    <div class="sb-row"><strong>Up-to-date</strong>
      <div class="sb-up">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M6.5 12.5l3.5 3.5 7.5-7.5"/></svg>
        <span>updated for the 11/10/2026 patch</span>
      </div>
    </div>
    <div class="sb-row"><strong>Used in</strong>
      <ul class="sb-plain">
        <li><span>Shattered Observatory CM</span></li>
        <li><span>Nightmare CM</span></li>
      </ul>
    </div>
    <div class="sb-row"><strong>Boons</strong>
      <ul class="sb-boons">
        <li><img class="sb-ic" src="../../icons/overview/quickness.png" alt=""><span><em>Quickness</em>: ~90% - self</span></li>
        <li><img class="sb-ic" src="../../icons/overview/fury.png" alt=""><span><em>Fury</em>: ~100% - self, ~46% - group</span></li>
        <li><img class="sb-ic" src="../../icons/overview/might.png" alt=""><span><em>Might</em>: ~8 stacks - self</span></li>
        <li><img class="sb-ic" src="../../icons/gameplay/swiftness.png" alt=""><span><em>Swiftness</em>: ~100% - self</span></li>
        <li><img class="sb-ic" src="../../icons/overview/resolution.png" alt=""><span><em>Resolution</em>: ~25% - self</span></li>
      </ul>
    </div>
    <div class="sb-row"><strong>Conditions</strong>
      <ul class="sb-conds">
        <li><img class="sb-ic" src="../../icons/overview/vulnerability.png" alt=""><span><em>Vulnerability</em>: ~12 stacks</span></li>
        <li><img class="sb-ic" src="../../icons/overview/bleeding.png" alt=""><span><em>Bleeding</em>: ~11 stacks</span></li>
        <li><img class="sb-ic" src="../../icons/status/weakness.png" alt=""><span><em>Weakness</em>: ~85%</span></li>
        <li><img class="sb-ic" src="../../icons/status/chilled.png" alt=""><span><em>Chilled</em>: ~60%</span></li>
      </ul>
    </div>
  </section>

  <!-- Radar ratings are drawn by radar-anim.js from these data attributes. Each point is out of 5. -->
  <section class="sb-stats">
    <div class="sb-radar">
    <svg id="chart" viewBox="0 0 440 290">
      <polygon class="grid" points="220,128 236.168,139.747 229.992,158.753 210.008,158.753 203.832,139.747"/>
      <polygon class="grid" points="220,111 252.336,134.493 239.985,172.507 200.015,172.507 187.664,134.493"/>
      <polygon class="grid" points="220,94 268.504,129.24 249.977,186.26 190.023,186.26 171.496,129.24"/>
      <polygon class="grid" points="220,77 284.672,123.987 259.969,200.013 180.031,200.013 155.328,123.987"/>
      <polygon class="grid" points="220,60 300.84,118.734 269.962,213.766 170.038,213.766 139.16,118.734"/>
      <polygon id="shape" points="220,60 300.84,118.734 249.977,186.26 210.008,158.753 139.16,118.734"/>
      <defs>
        <linearGradient id="fade0" gradientUnits="userSpaceOnUse" style="display: none;">
          <stop offset="0" stop-color="#b5dd98" stop-opacity="1"/>
          <stop offset="0.4" stop-color="#b5dd98" stop-opacity="0.8"/>
          <stop offset="1" stop-color="#b5dd98" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="fade1" gradientUnits="userSpaceOnUse" style="display: none;">
          <stop offset="0" stop-color="#b5dd98" stop-opacity="1"/>
          <stop offset="0.4" stop-color="#b5dd98" stop-opacity="0.8"/>
          <stop offset="1" stop-color="#b5dd98" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <line class="links" stroke="url(#fade0)" style="display: none;"/>
      <line class="links" stroke="url(#fade1)" style="display: none;"/>
      <g class="stat" tabindex="0" role="button" aria-label="Synergy 5" data-name="Synergy" data-value="5" data-desc="Extremely powerful when utilize the synergy">
        <line class="axis" x1="220" y1="145" x2="220" y2="60"/>
        <circle class="ring" r="5" cx="220" cy="60"/>
        <circle class="dot" r="4" cx="220" cy="60"/>
        <text x="220" y="42" text-anchor="middle">Synergy <tspan class="sb-radar-val">5</tspan></text>
      </g>
      <g class="stat" tabindex="0" role="button" aria-label="Dps 5" data-name="Dps" data-value="5" data-desc="Highest damage output">
        <line class="axis" x1="220" y1="145" x2="300.84" y2="118.734"/>
        <circle class="ring" r="5" cx="300.84" cy="118.734"/>
        <circle class="dot" r="4" cx="300.84" cy="118.734"/>
        <text x="321.763" y="115.935" text-anchor="start">Dps <tspan class="sb-radar-val">5</tspan></text>
      </g>
      <g class="stat" tabindex="0" role="button" aria-label="Independence 3" data-name="Independence" data-value="3" data-desc="Can survive for a little while without healer and self-provide necessary boons">
        <line class="axis" x1="220" y1="145" x2="269.962" y2="213.766"/>
        <circle class="ring" r="5" cx="249.977" cy="186.26"/>
        <circle class="dot" r="4" cx="249.977" cy="186.26"/>
        <text x="282.893" y="235.565" text-anchor="start">Independence <tspan class="sb-radar-val">3</tspan></text>
      </g>
      <g class="stat" tabindex="0" role="button" aria-label="Crowd control 1" data-name="Crowd control" data-value="1" data-desc="Little to none CC available options">
        <line class="axis" x1="220" y1="145" x2="170.038" y2="213.766"/>
        <circle class="ring" r="5" cx="210.008" cy="158.753"/>
        <circle class="dot" r="4" cx="210.008" cy="158.753"/>
        <text x="157.107" y="235.565" text-anchor="end">Crowd control <tspan class="sb-radar-val">1</tspan></text>
      </g>
      <g class="stat" tabindex="0" role="button" aria-label="Achieving mastery 5" data-name="Achieving mastery" data-value="5" data-desc="Extremely easy to reach full potential">
        <line class="axis" x1="220" y1="145" x2="139.16" y2="118.734"/>
        <circle class="ring" r="5" cx="139.16" cy="118.734"/>
        <circle class="dot" r="4" cx="139.16" cy="118.734"/>
        <text x="118.237" y="115.935" text-anchor="end">Achieving mastery <tspan class="sb-radar-val">5</tspan></text>
      </g>
    </svg>
      <div id="info" class="sb-radar-info" aria-live="polite"></div>
    </div>
    <p><b>Synergy:</b> works great with other <img class="inline-icon" src="../../icons/overview/soulbeast.png" alt=""><span class="t-skill">Power Soulbeast</span>. With the <span class="tt" data-tt="leader-of-the-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Leader of the Pack</span></span> trait used in the Static pre-cast, stances like <span class="tt" data-tt="one-wolf-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">One Wolf Pack</span></span> also buff nearby allies, and Soulbeasts’ stances duration stackable.</p>
  </section>

</div>

The <img class="inline-icon" src="../../icons/overview/soulbeast.png" alt=""><span class="t-skill">Power Soulbeast</span> is a strong Power Dps build offering:

- Very high burst damage thanks to <span class="tt" data-tt="sic-em"><img class="inline-icon" src="../../icons/overview/sic-em.png" alt=""><span class="t-skill">“Sic ’Em!”</span></span>.
- Strong party buff with <span class="tt" data-tt="one-wolf-pack"><img class="inline-icon" src="../../icons/overview/one-wolf-pack.png" alt=""><span class="t-skill">One Wolf Pack</span></span>.
- Strong reflect capabilities with <span class="tt" data-tt="whirling-defense"><img class="inline-icon" src="../../icons/overview/whirling-defense.png" alt=""><span class="t-skill">Whirling Defense</span></span>, which comes in handy on several encounters (e.g. Artsariiv, Arkk).

The build is rather self-sufficient due to:

- Personal <span class="tt" data-tt="quickness"><img class="inline-icon" src="../../icons/overview/quickness.png" alt=""><span class="t-boon">Quickness</span></span> from <span class="tt" data-tt="live-fast"><img class="inline-icon" src="../../icons/overview/live-fast.png" alt=""><span class="t-skill">Live Fast</span></span>.
- Boon extension from <span class="tt" data-tt="essence-of-speed"><img class="inline-icon" src="../../icons/overview/essence-of-speed.png" alt=""><span class="t-skill">Essence of Speed</span></span>, <span class="tt" data-tt="we-heal-as-one"><img class="inline-icon" src="../../icons/overview/we-heal-as-one.png" alt=""><span class="t-skill">“We Heal As One!”</span></span> and <span class="tt" data-tt="resounding-timbre"><img class="inline-icon" src="../../icons/overview/resounding-timbre.png" alt=""><span class="t-skill">Resounding Timbre</span></span> with <span class="tt" data-tt="sic-em"><img class="inline-icon" src="../../icons/overview/sic-em.png" alt=""><span class="t-skill">“Sic ’Em!”</span></span>.

This build benefits from slaying potions and slaying sigils such as <span class="tt" data-tt="slaying-potion"><img class="inline-icon" src="../../icons/overview/slaying-potion.png" alt=""><span class="t-item">Powerful Potion of Slaying Scarlet’s Armies</span></span> and <span class="tt" data-tt="sigil-serpent-slaying"><img class="inline-icon" src="../../icons/overview/sigil-serpent-slaying.png" alt=""><span class="t-sigil">Superior Sigil of Serpent Slaying</span></span>.

## Equipment { .section-divider }

<!-- gear: power-soulbeast -->

## Build { .section-divider }

<div class="bld-layout">
<div class="bld-left">
<div class="bld-toolbar">
  <div class="bld-options">
    <input type="radio" name="build-option" id="bo1" checked>
    <div class="bld-tablist" role="group" aria-label="Build options">
      <label for="bo1">#1 <small>Main</small></label>
    </div>
  </div>
  <button type="button" class="bld-template-btn" data-copy-build><span class="bld-template-code" aria-hidden="true">&lt;/&gt;</span> <span class="bld-template-label" aria-live="polite">Build Template</span></button>
</div>
<div class="bld-note bld-merged">
<div class="bld-slot bld-slot-skills"></div>
<div class="note-body">
<ul>
<li>Replace <span class="tt" data-tt="frost-trap"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Frost Trap</span></span> with <span class="tt" data-tt="signet-of-the-wild"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Signet of the Wild</span></span> when the encounter requires you to kill adds (e.g. Arkk, MAMA).</li>
<li>After your precast, swap <span class="tt" data-tt="one-wolf-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">One Wolf Pack</span></span> for <span class="tt" data-tt="strength-of-the-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Strength of the Pack</span></span> for extra DPS.</li>
</ul>
</div>
</div>
<div class="bld-note bld-merged">
<div class="bld-slot bld-slot-pets"></div>
<div class="note-body">
<ul>
<li>You can unmerge and swap to Carrion Devourer to use <span class="tt" data-tt="poisonous-cloud"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Poisonous Cloud</span></span> (F2) during encounter phasing for extra dps then merge back. Helpful for encounter like Ensolyss.</li>
</ul>
</div>
</div>
<div class="bld-auto" data-build="[&DQQeOSA/Nzp5AHkApQGlAbYAtQC1AKwBLhYuFi8GLwYAAAAAAAAAAAAAAAACMwAFAANn9wAAm/YAAOj2AAA=]">Loading build…</div>
<div class="bld-note">
<div class="note-title">Situational Trait Options</div>
<div class="note-body">
<div class="trait-row">
<span class="tt trait-icon" data-tt="predators-cunning"><img class="trait-big auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""></span>
<div class="trait-text">Can be taken instead of <span class="tt" data-tt="essence-of-speed"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Essence of Speed</span></span> if boons are not a problem and you are playing Sword for a very slight DPS increase.</div>
</div>
</div>
</div>
<div class="bld-defiance">
<div class="bld-def-title">Defiance Bar Damage</div>
<table class="bld-def-table">
<tr><th>Skill</th><th>Defiance Damage</th></tr>
<tr><td><span class="tt" data-tt="overbearing-smash"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Overbearing Smash</span></span> (Hammer&nbsp;3)</td><td>100 <span class="cc"><img class="status-icon" src="../../icons/status/daze.png" alt="">Daze</span><span class="plus">+</span>follow&#8209;up 125 <span class="cc"><img class="status-icon" src="../../icons/status/daze.png" alt="">Daze</span></td></tr>
<tr><td><span class="tt" data-tt="thump"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Thump</span></span> (Hammer&nbsp;5)</td><td>200 <span class="cc"><img class="status-icon" src="../../icons/status/knockdown.png" alt="">Knockdown</span></td></tr>
<tr><td><span class="tt" data-tt="path-of-scars"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Path of Scars</span></span> (Axe&nbsp;4)</td><td>150 <span class="cc"><img class="status-icon" src="../../icons/status/pull.png" alt="">Pull</span></td></tr>
<tr><td><span class="tt" data-tt="point-blank-shot"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Point-Blank Shot</span></span> (Longbow&nbsp;4)</td><td>150 <span class="cc"><img class="status-icon" src="../../icons/status/knockback.png" alt="">Knockback</span></td></tr>
<tr><td><span class="tt" data-tt="storm-spirit"><img class="inline-icon" src="../../icons/skills/storm-spirit.png" alt=""><span class="t-skill">Storm Spirit</span></span></td><td>200 <span class="cc"><img class="status-icon" src="../../icons/status/daze.png" alt="">Daze</span></td></tr>
<tr><td><span class="tt" data-tt="winters-bite"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Winter’s Bite</span></span> (Axe&nbsp;3)</td><td>33/s <span class="cnd"><img class="status-icon" src="../../icons/status/chilled.png" alt="">Chilled</span><span class="plus">+</span>20/s <span class="cnd"><img class="status-icon" src="../../icons/status/weakness.png" alt="">Weakness</span></td></tr>
<tr><td><span class="tt" data-tt="sword-3"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Serpent’s Strike</span></span> (Sword&nbsp;3)</td><td>50/s <span class="cnd"><img class="status-icon" src="../../icons/status/immobile.png" alt="">Immobile</span></td></tr>
<tr><td><span class="tt" data-tt="unleashed-overbearing-smash"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Overbearing Smash</span></span> (Hammer&nbsp;3)</td><td>33/s <span class="cnd"><img class="status-icon" src="../../icons/status/blinded.png" alt="">Blinded</span></td></tr>
</table>
</div>
</div>
<div class="bld-right">
<!-- gear-note: power-soulbeast situational-weapons -->
<div class="sb-box-wrap">
<div class="sb-box" aria-label="Fractal set-up reference">
<div class="sb-box-title">Fractal Set-up Reference</div>
<img class="sb-chev" src="../../icons/overview/soulbeast.png" alt="" aria-hidden="true">
<section class="sb-box-sec sb-so">
<div class="sb-sec-title">Shattered Observatory CM</div>
<div class="sb-track">
<div class="sb-tl" aria-hidden="true">
<span class="sb-line"></span>
<span class="sb-mini" style="left:33.333%"><span class="sb-mini-ic" style="--glow-delay:0.97s"><i></i></span><em>Mini-event</em></span>
</div>
<div class="sb-bosses">
<article class="sb-boss">
<span class="sb-hex-wrap" style="--glow-delay:0s"><span class="sb-hex"><img src="../../icons/bosses/skorvald.png" alt=""></span></span>
<div class="sb-boss-name">Skorvald</div>
<ul class="sb-cons">
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-force" data-label="Force" aria-label="Superior Sigil of Force"><img src="../../icons/gear/sigil-force.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-impact" data-label="Impact" aria-label="Superior Sigil of Impact"><img src="../../icons/gear/sigil-impact.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="food-steak" data-label="Cilantro Steak" aria-label="Cilantro Lime Sous-Vide Steak"><img src="../../icons/gear/food-steak.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="sharpening-stone" data-label="Sharp Stone" aria-label="Superior Sharpening Stone"><img src="../../icons/gear/sharpening-stone.png" alt=""></span></li>
<li class="sb-row-full"><span class="tt sb-cons-tip t-item" data-tt="relic-dragonhunter" data-label="Relic of the Dragonhunter" aria-label="Relic of the Dragonhunter"><img src="../../icons/gear/relic-dragonhunter.png" alt=""></span></li>
</ul>
<div class="sb-bar">
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="we-heal-as-one" aria-label="“We Heal As One!”"><img src="../../icons/overview/we-heal-as-one.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="sic-em" aria-label="“Sic ’Em!”"><img src="../../icons/overview/sic-em.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="storm-spirit" aria-label="Storm Spirit"><img src="../../icons/skills/storm-spirit.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="frost-trap" aria-label="Frost Trap"><img src="../../icons/skills/frost-trap.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="strength-of-the-pack" aria-label="Strength of the Pack!"><img src="../../icons/skills/strength-of-the-pack.png" alt=""></span></span>
</div>
</article>
<article class="sb-boss">
<span class="sb-hex-wrap" style="--glow-delay:1.98s"><span class="sb-hex"><img src="../../icons/bosses/artsariiv.png" alt=""></span></span>
<div class="sb-boss-name">Artsariiv</div>
<ul class="sb-cons">
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-force" data-label="Force" aria-label="Superior Sigil of Force"><img src="../../icons/gear/sigil-force.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-severance" data-label="Severance" aria-label="Superior Sigil of Severance"><img src="../../icons/gear/sigil-severance.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="food-steak" data-label="Cilantro Steak" aria-label="Cilantro Lime Sous-Vide Steak"><img src="../../icons/gear/food-steak.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="sharpening-stone" data-label="Sharp Stone" aria-label="Superior Sharpening Stone"><img src="../../icons/gear/sharpening-stone.png" alt=""></span></li>
<li class="sb-row-full"><span class="tt sb-cons-tip t-item" data-tt="relic-dragonhunter" data-label="Relic of the Dragonhunter" aria-label="Relic of the Dragonhunter"><img src="../../icons/gear/relic-dragonhunter.png" alt=""></span></li>
</ul>
<div class="sb-bar">
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="we-heal-as-one" aria-label="“We Heal As One!”"><img src="../../icons/overview/we-heal-as-one.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="sic-em" aria-label="“Sic ’Em!”"><img src="../../icons/overview/sic-em.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="storm-spirit" aria-label="Storm Spirit"><img src="../../icons/skills/storm-spirit.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="frost-trap" aria-label="Frost Trap"><img src="../../icons/skills/frost-trap.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="strength-of-the-pack" aria-label="Strength of the Pack!"><img src="../../icons/skills/strength-of-the-pack.png" alt=""></span></span>
</div>
</article>
<article class="sb-boss">
<span class="sb-hex-wrap" style="--glow-delay:3.78s"><span class="sb-hex"><img src="../../icons/bosses/arkk.png" alt=""></span></span>
<div class="sb-boss-name">Arkk</div>
<ul class="sb-cons">
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-force" data-label="Force" aria-label="Superior Sigil of Force"><img src="../../icons/gear/sigil-force.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-impact" data-label="Impact" aria-label="Superior Sigil of Impact"><img src="../../icons/gear/sigil-impact.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="food-steak" data-label="Cilantro Steak" aria-label="Cilantro Lime Sous-Vide Steak"><img src="../../icons/gear/food-steak.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="slaying-potion" data-label="Scarlet Potion" aria-label="Powerful Potion of Slaying Scarlet’s Armies"><img src="../../icons/overview/slaying-potion.png" alt=""></span></li>
<li class="sb-row-full"><span class="tt sb-cons-tip t-item" data-tt="relic-firework" data-label="Relic of Fireworks" aria-label="Relic of the Firework"><img src="../../icons/gear/relic-firework.png" alt=""></span></li>
</ul>
<div class="sb-bar">
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="we-heal-as-one" aria-label="“We Heal As One!”"><img src="../../icons/overview/we-heal-as-one.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="sic-em" aria-label="“Sic ’Em!”"><img src="../../icons/overview/sic-em.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="storm-spirit" aria-label="Storm Spirit"><img src="../../icons/skills/storm-spirit.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="signet-of-the-wild" aria-label="Signet of the Wild"><img src="../../icons/skills/signet-of-the-wild.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="strength-of-the-pack" aria-label="Strength of the Pack!"><img src="../../icons/skills/strength-of-the-pack.png" alt=""></span></span>
</div>
</article>
</div>
</div>
</section>
<section class="sb-box-sec sb-nm">
<div class="sb-sec-title">Nightmare CM</div>
<div class="sb-track">
<div class="sb-tl" aria-hidden="true">
<span class="sb-line"></span>
<span class="sb-mini" style="left:33.333%"><span class="sb-mini-ic" style="--glow-delay:6.94s"><i></i></span><em>Mini-event</em></span>
<span class="sb-mini" style="left:66.667%"><span class="sb-mini-ic" style="--glow-delay:9.14s"><i></i></span><em>Mini-event</em></span>
</div>
<div class="sb-bosses">
<article class="sb-boss">
<span class="sb-hex-wrap" style="--glow-delay:5.73s"><span class="sb-hex"><img src="../../icons/bosses/mama.png" alt=""></span></span>
<div class="sb-boss-name">MAMA</div>
<ul class="sb-cons">
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-force" data-label="Force" aria-label="Superior Sigil of Force"><img src="../../icons/gear/sigil-force.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-impact" data-label="Impact" aria-label="Superior Sigil of Impact"><img src="../../icons/gear/sigil-impact.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="food-steak" data-label="Cilantro Steak" aria-label="Cilantro Lime Sous-Vide Steak"><img src="../../icons/gear/food-steak.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="slaying-potion" data-label="Scarlet Potion" aria-label="Powerful Potion of Slaying Scarlet’s Armies"><img src="../../icons/overview/slaying-potion.png" alt=""></span></li>
<li class="sb-row-full"><span class="tt sb-cons-tip t-item" data-tt="relic-firework" data-label="Relic of Fireworks" aria-label="Relic of the Firework"><img src="../../icons/gear/relic-firework.png" alt=""></span></li>
</ul>
<div class="sb-bar">
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="we-heal-as-one" aria-label="“We Heal As One!”"><img src="../../icons/overview/we-heal-as-one.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="sic-em" aria-label="“Sic ’Em!”"><img src="../../icons/overview/sic-em.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="storm-spirit" aria-label="Storm Spirit"><img src="../../icons/skills/storm-spirit.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="signet-of-the-wild" aria-label="Signet of the Wild"><img src="../../icons/skills/signet-of-the-wild.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="strength-of-the-pack" aria-label="Strength of the Pack!"><img src="../../icons/skills/strength-of-the-pack.png" alt=""></span></span>
</div>
</article>
<article class="sb-boss">
<span class="sb-hex-wrap" style="--glow-delay:7.95s"><span class="sb-hex"><img src="../../icons/bosses/siax.png" alt=""></span></span>
<div class="sb-boss-name">Siax</div>
<ul class="sb-cons">
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-force" data-label="Force" aria-label="Superior Sigil of Force"><img src="../../icons/gear/sigil-force.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-serpent-slaying" data-label="Serpent" aria-label="Superior Sigil of Serpent Slaying"><img src="../../icons/overview/sigil-serpent-slaying.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="food-steak" data-label="Cilantro Steak" aria-label="Cilantro Lime Sous-Vide Steak"><img src="../../icons/gear/food-steak.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="slaying-potion" data-label="Scarlet Potion" aria-label="Powerful Potion of Slaying Scarlet’s Armies"><img src="../../icons/overview/slaying-potion.png" alt=""></span></li>
<li class="sb-row-full"><span class="tt sb-cons-tip t-item" data-tt="relic-dragonhunter" data-label="Relic of the Dragonhunter" aria-label="Relic of the Dragonhunter"><img src="../../icons/gear/relic-dragonhunter.png" alt=""></span></li>
</ul>
<div class="sb-bar">
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="we-heal-as-one" aria-label="“We Heal As One!”"><img src="../../icons/overview/we-heal-as-one.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="sic-em" aria-label="“Sic ’Em!”"><img src="../../icons/overview/sic-em.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="storm-spirit" aria-label="Storm Spirit"><img src="../../icons/skills/storm-spirit.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="frost-trap" aria-label="Frost Trap"><img src="../../icons/skills/frost-trap.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="strength-of-the-pack" aria-label="Strength of the Pack!"><img src="../../icons/skills/strength-of-the-pack.png" alt=""></span></span>
</div>
</article>
<article class="sb-boss">
<span class="sb-hex-wrap" style="--glow-delay:10.17s"><span class="sb-hex"><img src="../../icons/bosses/ensolyss.png" alt=""></span></span>
<div class="sb-boss-name">Ensolyss</div>
<ul class="sb-cons">
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-force" data-label="Force" aria-label="Superior Sigil of Force"><img src="../../icons/gear/sigil-force.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-sigil" data-tt="sigil-serpent-slaying" data-label="Serpent" aria-label="Superior Sigil of Serpent Slaying"><img src="../../icons/overview/sigil-serpent-slaying.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="food-steak" data-label="Cilantro Steak" aria-label="Cilantro Lime Sous-Vide Steak"><img src="../../icons/gear/food-steak.png" alt=""></span></li>
<li><span class="tt sb-cons-tip t-item" data-tt="slaying-potion" data-label="Scarlet Potion" aria-label="Powerful Potion of Slaying Scarlet’s Armies"><img src="../../icons/overview/slaying-potion.png" alt=""></span></li>
<li class="sb-row-full"><span class="tt sb-cons-tip t-item" data-tt="relic-dragonhunter" data-label="Relic of the Dragonhunter" aria-label="Relic of the Dragonhunter"><img src="../../icons/gear/relic-dragonhunter.png" alt=""></span></li>
</ul>
<div class="sb-bar">
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="we-heal-as-one" aria-label="“We Heal As One!”"><img src="../../icons/overview/we-heal-as-one.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="sic-em" aria-label="“Sic ’Em!”"><img src="../../icons/overview/sic-em.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="storm-spirit" aria-label="Storm Spirit"><img src="../../icons/skills/storm-spirit.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="frost-trap" aria-label="Frost Trap"><img src="../../icons/skills/frost-trap.png" alt=""></span></span>
<span class="sb-slot"><span class="tt rotation-icon-only" data-tt="strength-of-the-pack" aria-label="Strength of the Pack!"><img src="../../icons/skills/strength-of-the-pack.png" alt=""></span></span>
</div>
</article>
</div>
</div>
</section>
</div>
</div>
</div>
</div>

## Gameplay { .section-divider }

<img class="inline-icon" src="../../icons/overview/soulbeast.png" alt=""><span class="t-skill">Power Soulbeast</span> focuses on fitting damage into the 10 second burst window of <span class="tt" data-tt="sic-em"><img class="inline-icon" src="../../icons/overview/sic-em.png" alt=""><span class="t-skill">“Sic ’Em!”</span></span>. Stack these modifiers:

- <span class="tt" data-tt="twice-as-vicious"><img class="inline-icon" src="../../icons/gameplay/twice-as-vicious.png" alt=""><span class="t-skill">Twice as Vicious</span></span> is gained for 10 seconds after using any hard CC skill. See the Defiance Bar Damage table above.
- <span class="tt" data-tt="lesser-sic-em"><img class="inline-icon" src="../../icons/gameplay/lesser-sic-em.png" alt=""><span class="t-skill">Lesser “Sic ’Em!”</span></span> is cast on your target when you hit with a Beast skill through <span class="tt" data-tt="go-for-the-throat"><img class="inline-icon" src="../../icons/gameplay/go-for-the-throat.png" alt=""><span class="t-skill">Go for the Throat</span></span>, giving you the same damage bonus for 8 seconds.
- <span class="tt" data-tt="loud-whistle"><img class="inline-icon" src="../../icons/gameplay/loud-whistle.png" alt=""><span class="t-skill">Loud Whistle</span></span> is active while you are above 90% health, increasing your pet’s strike damage.
- <span class="tt" data-tt="relic-dragonhunter"><img class="inline-icon" src="../../icons/gear/relic-dragonhunter.png" alt=""><span class="t-item">Relic of the Dragonhunter</span></span> or <span class="tt" data-tt="relic-firework"><img class="inline-icon" src="../../icons/gameplay/relic-firework.png" alt=""><span class="t-item">Relic of the Firework</span></span> — take Dragonhunter when your trap can trigger it, otherwise Firework with the skills listed below.

You want to **always** be in <span class="tt" data-tt="beastmode"><img class="inline-icon" src="../../icons/gameplay/beastmode.png" alt=""><span class="t-skill">Beastmode</span></span> when dealing damage. A lot of attributes and modifiers are tied to it. Besides manually using <span class="tt" data-tt="leave-beastmode"><img class="inline-icon" src="../../icons/gameplay/leave-beastmode.png" alt=""><span class="t-skill">Leave Beastmode</span></span>, you will get kicked out of <span class="tt" data-tt="beastmode"><img class="inline-icon" src="../../icons/gameplay/beastmode.png" alt=""><span class="t-skill">Beastmode</span></span> when your <span class="t-skill">Rigorous Certainty</span> granted by <span class="tt mistlock-icon" data-tt="mistlock-singularity"><img class="inline-icon" src="../../icons/gameplay/mistlock-singularity.png" alt=""><span class="t-item">Mistlock Singularity</span></span> activates.

For your <span class="tt" data-tt="sic-em"><img class="inline-icon" src="../../icons/overview/sic-em.png" alt=""><span class="t-skill">“Sic ’Em!”</span></span> burst make sure you are in <span class="tt" data-tt="beastmode"><img class="inline-icon" src="../../icons/gameplay/beastmode.png" alt=""><span class="t-skill">Beastmode</span></span> and, if possible, have all of the modifiers mentioned above. On top of that it is beneficial to align the burst with moments where the target takes increased damage, for example when <span class="tt" data-tt="exposed"><img class="inline-icon" src="../../icons/gameplay/exposed.png" alt=""><span class="t-effect">Exposed</span></span> or <span class="tt" data-tt="stun"><img class="inline-icon" src="../../icons/gameplay/stun.png" alt=""><span class="t-cc">Stun</span></span> are present on the target. <span class="t-cc">Stun</span> increases your damage dealt when playing with <span class="tt" data-tt="sigil-impact"><img class="inline-icon" src="../../icons/gear/sigil-impact.png" alt=""><span class="t-sigil">Superior Sigil of Impact</span></span>. Your skills will also deal slightly more damage when hitting on a weapon set with Axe or Sword due to <span class="tt" data-tt="strider-strength"><img class="inline-icon" src="../../icons/gear/trait-strider-strength.png" alt=""><span class="t-skill">Strider’s Strength</span></span>.

<div class="gp-layout gp-layout-single">
<div class="gp-side">
<div class="gp-side-title">Relic of Fireworks Skills</div>
<div class="gp-side-desc"><span class="tt" data-tt="relic-firework"><img class="inline-icon" src="../../icons/gameplay/relic-firework.png" alt=""><span class="t-item">Relic of the Firework</span></span> activates when you use a skill with a recharge of 20 seconds or longer.</div>
<ul class="gp-side-list">
<li><span class="tt" data-tt="worldly-impact"><img class="inline-icon" src="../../icons/gameplay/worldly-impact.png" alt=""><span class="t-skill">Worldly Impact</span></span> (F3)</li>
<li><span class="tt" data-tt="thump"><img class="inline-icon" src="../../icons/gameplay/thump.png" alt=""><span class="t-skill">Thump</span></span>/<span class="tt" data-tt="unleashed-thump"><img class="inline-icon" src="../../icons/gameplay/unleashed-thump.png" alt=""><span class="t-skill">Unleashed Thump</span></span> (Hammer&nbsp;5)</li>
<li><span class="tt" data-tt="whirling-defense"><img class="inline-icon" src="../../icons/overview/whirling-defense.png" alt=""><span class="t-skill">Whirling Defense</span></span> (Axe&nbsp;5)</li>
<li><span class="tt" data-tt="barrage"><img class="inline-icon" src="../../icons/gameplay/barrage.png" alt=""><span class="t-skill">Barrage</span></span> (Longbow&nbsp;5)</li>
</ul>
</div>
</div>

## Rotation { .section-divider }

<div class="rotation-warning">
<svg class="rotation-warning-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 1 22h22L12 2zm0 6.2c.6 0 1 .4 1 1v5.1a1 1 0 0 1-2 0V9.2c0-.6.4-1 1-1zm0 10.1a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z" fill="currentColor"/></svg>
<p>Golem rotations from Raids are generally suboptimal in Fractals due to being optimized for sustained DPS. In Fractals players need to adapt their rotation to the amount of time a group needs to finish a phase or specific burst windows like <span class="tt" data-tt="exposed"><img class="inline-icon" src="../../icons/gameplay/exposed.png" alt=""><span class="t-effect">Exposed</span></span>.</p>
</div>

<div class="rotation-layout">
<div class="rotation-opener">
<div class="rotation-relic-select">
<input class="rotation-relic-input" type="radio" id="rotation-relic-dh" name="rotation-relic" checked>
<input class="rotation-relic-input" type="radio" id="rotation-relic-firework" name="rotation-relic">
<div class="rotation-relic-tabs" role="group" aria-label="Burst relic loadout">
<label for="rotation-relic-dh">Relic of the Dragonhunter</label>
<label for="rotation-relic-firework">Relic of Firework</label>
</div>
<div class="rotation-relic-bars">
<div class="rotation-relic-bar rotation-relic-dh-skills"></div>
<div class="rotation-relic-bar rotation-relic-firework-skills"></div>
</div>
</div>
<div class="rotation-warning rotation-note rotation-burst-note">
<p><strong>Note:</strong> <span class="tt" data-tt="bite" data-tt-id="skills:40625"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Bite</span></span> F1 and <span class="tt" data-tt="maul"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Maul</span></span> F2 should be used off-cooldown.<br>You can use <span class="tt" data-tt="storm-spirit"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Storm Spirit</span></span> off-cooldown as well but make sure it is available when preparing to do Burst Loop.</p>
</div>
<div class="rotation-relic-rotations rotation-dh-rotation">
<h3>Burst</h3>
<ol>
<li><span class="tt" data-tt="storm-spirit"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Storm Spirit</span></span></li>
<li><span class="tt" data-tt="frost-trap"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Frost Trap</span></span> (Optional if you already Pre-trap)</li>
<li><span class="tt" data-tt="worldly-impact"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Worldly Impact</span></span> F3 + <span class="tt" data-tt="sic-em"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">“Sic ’Em!”</span></span></li>
<li><span class="tt" data-tt="bite" data-tt-id="skills:40625"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Bite</span></span> F1</li>
<li><span class="tt" data-tt="unleashed-savage-shock-wave"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Savage Shock Wave</span></span> 4</li>
<li><span class="tt" data-tt="maul"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Maul</span></span> F2</li>
<li><span class="tt" data-tt="unleashed-wild-swing" data-tt-id="skills:63335"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Wild Swing</span></span> 2</li>
<li><span class="tt" data-tt="weapon-swap"><img class="inline-icon" src="../../icons/gameplay/weapon-swap.png" alt=""><span class="t-skill">Weapon Swap</span></span></li>
<li><span class="tt" data-tt="path-of-scars"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Path of Scars</span></span> 4 → <span class="tt" data-tt="winters-bite"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Winter’s Bite</span></span> 3 → <span class="tt" data-tt="splitblade"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Splitblade</span></span> 2</li>
<li><span class="tt" data-tt="frost-trap"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Frost Trap</span></span></li>
<li><span class="tt" data-tt="whirling-defense"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Whirling Defense</span></span> 5</li>
</ol>
<div class="rotation-loops">
<div class="rotation-loop">
<h3>Axe/Axe Loop</h3>
<ol start="1">
<li>Auto Attack x2</li>
<li><span class="tt" data-tt="splitblade"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Splitblade</span></span> 2</li>
<li>Auto Attack</li>
<li><span class="tt" data-tt="winters-bite"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Winter’s Bite</span></span> 3</li>
<li>Auto Attack x2</li>
<li><span class="tt" data-tt="path-of-scars"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Path of Scars</span></span> 4 → <span class="tt" data-tt="splitblade"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Splitblade</span></span> 2</li>
</ol>
</div>
<div class="rotation-loop">
<h3>Hammer Loop</h3>
<ol start="1">
<li><span class="tt" data-tt="unleashed-savage-shock-wave"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Savage Shock Wave</span></span> 4 → <span class="tt" data-tt="unleashed-wild-swing" data-tt-id="skills:63335"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Wild Swing</span></span> 2 → <span class="tt" data-tt="unleashed-thump"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Thump</span></span> 5</li>
<li><span class="tt" data-tt="storm-spirit"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Storm Spirit</span></span></li>
<li>Auto Attack Chain x3</li>
<li><span class="tt" data-tt="unleashed-wild-swing" data-tt-id="skills:63335"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Wild Swing</span></span> 2 → <span class="tt" data-tt="overbearing-smash"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Overbearing Smash</span></span> 3</li>
<li>Auto Attack Chain x2</li>
</ol>
<ol class="rotation-burst-final" start="6">
<li>Burst Loop</li>
</ol>
</div>
</div>
</div>
<div class="rotation-relic-rotations rotation-firework-rotation">
<h3>Burst</h3>
<ol>
<li><span class="tt" data-tt="storm-spirit"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Storm Spirit</span></span></li>
<li><span class="tt" data-tt="worldly-impact"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Worldly Impact</span></span> F3 + <span class="tt" data-tt="sic-em"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">“Sic ’Em!”</span></span></li>
<li><span class="tt" data-tt="bite" data-tt-id="skills:40625"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Bite</span></span> F1</li>
<li><span class="tt" data-tt="unleashed-savage-shock-wave"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Savage Shock Wave</span></span> 4</li>
<li><span class="tt" data-tt="maul"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Maul</span></span> F2</li>
<li><span class="tt" data-tt="unleashed-wild-swing" data-tt-id="skills:63335"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Wild Swing</span></span> 2</li>
<li><span class="tt" data-tt="weapon-swap"><img class="inline-icon" src="../../icons/gameplay/weapon-swap.png" alt=""><span class="t-skill">Weapon Swap</span></span></li>
<li><span class="tt" data-tt="path-of-scars"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Path of Scars</span></span> 4 → <span class="tt" data-tt="winters-bite"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Winter’s Bite</span></span> 3 → <span class="tt" data-tt="splitblade"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Splitblade</span></span> 2</li>
<li><span class="tt" data-tt="whirling-defense"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Whirling Defense</span></span> 5</li>
</ol>
<div class="rotation-loops">
<div class="rotation-loop">
<h3>Axe/Axe Loop</h3>
<ol start="1">
<li>Auto Attack x2</li>
<li><span class="tt" data-tt="splitblade"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Splitblade</span></span> 2</li>
<li>Auto Attack</li>
<li><span class="tt" data-tt="winters-bite"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Winter’s Bite</span></span> 3</li>
<li>Auto Attack x2</li>
<li><span class="tt" data-tt="path-of-scars"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Path of Scars</span></span> 4 → <span class="tt" data-tt="splitblade"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Splitblade</span></span> 2</li>
</ol>
</div>
<div class="rotation-loop">
<h3>Hammer Loop</h3>
<ol start="1">
<li><span class="tt" data-tt="unleashed-savage-shock-wave"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Savage Shock Wave</span></span> 4 → <span class="tt" data-tt="unleashed-wild-swing" data-tt-id="skills:63335"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Wild Swing</span></span> 2 → <span class="tt" data-tt="unleashed-thump"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Thump</span></span> 5</li>
<li><span class="tt" data-tt="storm-spirit"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Storm Spirit</span></span></li>
<li>Auto Attack Chain x3</li>
<li><span class="tt" data-tt="unleashed-wild-swing" data-tt-id="skills:63335"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Unleashed Wild Swing</span></span> 2 → <span class="tt" data-tt="overbearing-smash"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Overbearing Smash</span></span> 3</li>
<li>Auto Attack Chain x2</li>
</ol>
<ol class="rotation-burst-final" start="6">
<li>Burst Loop</li>
</ol>
</div>
</div>
</div>
</div>
<div class="rotation-panel">
<div class="rotation-panel-title">Pre-casting</div>
<div class="rotation-panel-body">
<div class="rotation-presets">
<input class="rotation-preset-input" type="radio" id="rotation-pug" name="rotation-preset">
<input class="rotation-preset-input" type="radio" id="rotation-static" name="rotation-preset" checked>
<div class="rotation-preset-tabs" role="group" aria-label="Pre-casting setup">
<label for="rotation-pug">Pug</label>
<label for="rotation-static">Static</label>
</div>
<div class="rotation-preset-content">
<div class="rotation-preset-panel rotation-preset-pug">
<div class="rotation-warning rotation-note">
<svg class="rotation-warning-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 1 22h22L12 2zm0 6.2c.6 0 1 .4 1 1v5.1a1 1 0 0 1-2 0V9.2c0-.6.4-1 1-1zm0 10.1a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z" fill="currentColor"/></svg>
<p><strong>Note:</strong> Equip <span class="tt" data-tt="strength-of-the-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Strength of the Pack</span></span> as your Elite Skill and only use it when starting the fight.</p>
</div>
<ol>
<li><span class="tt" data-tt="call-of-the-wild"><img class="inline-icon" src="../../icons/gameplay/call-of-the-wild.png" alt=""><span class="t-skill">Call of the Wild</span></span> 5 → <span class="tt mistlock-icon" data-tt="mistlock-singularity"><img class="inline-icon" src="../../icons/gameplay/mistlock-singularity.png" alt=""><span class="t-item">Mistlock Singularity</span></span> → <span class="tt" data-tt="call-of-the-wild"><img class="inline-icon" src="../../icons/gameplay/call-of-the-wild.png" alt=""><span class="t-skill">Call of the Wild</span></span> 5</li>
</ol>
<ol start="2">
<li><span class="tt" data-tt="scepter-of-thorn"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Scepter of Thorn</span></span> → <span class="tt" data-tt="mad-king-cackle"><img class="inline-icon" src="../../icons/gameplay/mad-king-cackle.png" alt=""><span class="t-skill">Mad King Cackle</span></span> 2 → <span class="tt" data-tt="leave-transform"><img class="inline-icon" src="../../icons/gameplay/leave-transformation.png" alt=""><span class="t-skill">Leave Transformation</span></span> + <span class="tt" data-tt="beastmode"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Beastmode</span></span> F5</li>
</ol>
<ol start="3">
<li><strong>Swap</strong> to <span class="tt" data-tt="relic-director"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of the Director</span></span> template → <span class="tt" data-tt="we-heal-as-one"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">“We Heal As One!”</span></span></li>
<li><strong>Swap</strong> to <span class="tt" data-tt="relic-brawler"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of the Brawler</span></span> template → <span class="tt" data-tt="ancestral-grace"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Ancestral Grace</span></span> Staff&nbsp;3</li>
</ol>
<p class="rotation-tip"><em>Tip: You can move your cursor on top of your health pool UI to snap your skillshots on top of you.</em></p>
<ol start="5">
<li><strong>Swap</strong> to <span class="tt" data-tt="relic-firework"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of Fireworks</span></span> / <span class="tt" data-tt="relic-dragonhunter"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of the Dragonhunter</span></span> template.</li>
</ol>
<div class="rotation-video">
<iframe src="https://www.youtube-nocookie.com/embed/HBjGCuwAZEQ" title="Pug precasting video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>
</div>
<div class="rotation-preset-panel rotation-preset-static">
<div class="rotation-warning rotation-note">
<svg class="rotation-warning-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 1 22h22L12 2zm0 6.2c.6 0 1 .4 1 1v5.1a1 1 0 0 1-2 0V9.2c0-.6.4-1 1-1zm0 10.1a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z" fill="currentColor"/></svg>
<p><strong>Note:</strong> Equip <span class="tt" data-tt="one-wolf-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">One Wolf Pack</span></span> as your Elite Skill.</p>
</div>
<ol>
<li>Start <strong>Unmerged</strong> with <span class="tt" data-tt="relic-claw"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of the Claw</span></span> template + <span class="tt" data-tt="leader-of-the-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Leader of the Pack</span></span> trait.</li>
<li><span class="tt" data-tt="call-of-the-wild"><img class="inline-icon" src="../../icons/gameplay/call-of-the-wild.png" alt=""><span class="t-skill">Call of the Wild</span></span> 5 + <span class="tt" data-tt="one-wolf-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">One Wolf Pack</span></span> → <span class="tt mistlock-icon" data-tt="mistlock-singularity"><img class="inline-icon" src="../../icons/gameplay/mistlock-singularity.png" alt=""><span class="t-item">Mistlock Singularity</span></span> → <span class="tt" data-tt="one-wolf-pack"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">One Wolf Pack</span></span> + <span class="tt" data-tt="call-of-the-wild"><img class="inline-icon" src="../../icons/gameplay/call-of-the-wild.png" alt=""><span class="t-skill">Call of the Wild</span></span> 5</li>
<li><span class="tt" data-tt="endless-choya-piñata-tonic"><img class="inline-icon" src="../../icons/gameplay/endless-choya-pinata-tonic.png" alt=""><span class="t-item">Endless Choya Piñata Tonic</span></span> / <span class="tt" data-tt="unbreakable-choir-bell"><img class="inline-icon" src="../../icons/gameplay/unbreakable-choir-bell.png" alt=""><span class="t-item">Unbreakable Choir Bell</span></span> → <strong>Swap</strong> to <span class="tt" data-tt="oppressive-superiority"><img class="inline-icon" src="../../icons/gameplay/oppressive-superiority.png" alt=""><span class="t-skill">Oppressive Superiority</span></span> trait → <span class="tt" data-tt="return"><img class="inline-icon" src="../../icons/gameplay/return.png" alt=""><span class="t-skill">Return</span></span></li>
<li><span class="tt" data-tt="scepter-of-thorn"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Scepter of Thorn</span></span> → <span class="tt" data-tt="mad-king-cackle"><img class="inline-icon" src="../../icons/gameplay/mad-king-cackle.png" alt=""><span class="t-skill">Mad King Cackle</span></span> 2 → <span class="tt" data-tt="leave-transform"><img class="inline-icon" src="../../icons/gameplay/leave-transformation.png" alt=""><span class="t-skill">Leave Transformation</span></span> + <span class="tt" data-tt="beastmode"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Beastmode</span></span> F5</li>
</ol>
<ol start="5">
<li><strong>Swap</strong> to <span class="tt" data-tt="relic-director"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of the Director</span></span> template → <span class="tt" data-tt="we-heal-as-one"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">“We Heal As One!”</span></span></li>
<li><strong>Swap</strong> to <span class="tt" data-tt="relic-brawler"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of the Brawler</span></span> template → <span class="tt" data-tt="ancestral-grace"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-skill">Ancestral Grace</span></span> Staff&nbsp;3</li>
</ol>
<p class="rotation-tip"><em>Tip: You can move your cursor on top of your health pool UI to snap your skillshots on top of you.</em></p>
<ol start="7">
<li><strong>Swap</strong> to <span class="tt" data-tt="relic-firework"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of Fireworks</span></span> / <span class="tt" data-tt="relic-dragonhunter"><img class="inline-icon auto-icon" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><span class="t-item">Relic of the Dragonhunter</span></span> template.</li>
</ol>
<div class="rotation-video">
<iframe src="https://www.youtube-nocookie.com/embed/GGjcKZOUI0k" title="Static precasting video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
