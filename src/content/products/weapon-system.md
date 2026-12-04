---
title: Weapon System
tagline: Sci-fi blasters that feel instant and stay smooth in a full server.
summary: Blasters with visible bolts, swappable modes and real holsters. Shots feel instant, the server decides every hit, and it all stays smooth with a full server firing at once.
notice: This version is currently under active development. Everything shown here is subject to change before release.
kind: system
status: available
polarProductId: ccf5361c-c761-45d1-834c-5661de5be920
checkoutUrl: https://buy.polar.sh/polar_cl_bxDo0yGJgXIp4aBjdW8Qhe6NDl2UuTAAJhEjf2L5INO
icon: blaster
logo: /icons/blaster.svg
hue: ["#0a1f5c", "#1f4fa8"]
featured: true
order: 2
features:
  - title: Built for full servers
    text: Pooled, batched and culled, so a server full of players firing stays smooth.
  - title: Instant and server-authoritative
    text: Shots feel instant on your screen, and the server still decides every hit.
  - title: Modes, attachments and mods
    text: Swap barrels and magazines by hand, and install mods on a single weapon.
  - title: NPC- and vehicle-ready
    text: The same weapons work for NPCs, turrets and vehicles.

overview:
  - eyebrow: On the way
    pinned: true
    title: Fresh from the forge.
    text: The all-new Version 4 is being built right now. Here's what's coming.
    tiles:
      - title: Flamethrower
        text: A continuous stream of fire at close range that sets everything it touches alight.
        badge: In development
      - title: Sabers and swords
        text: Melee weapons with their own animations, on the same holsters and hit system.
        badge: Planned
      - title: Finished UI packs
        text: Styled interfaces for ammo, heat and scopes, in place of the development readout.
        badge: Planned

  - eyebrow: Performance
    title: Smooth in a full server.
    text: Every part of the system is built to stay out of the frame budget, whether one player is shooting or a whole server.
    tiles:
      - title: Nothing ticks
        text: Heat, cooling and reloads are worked out from timestamps only when needed, never updated every frame. Weapons that aren't firing cost next to nothing.
        size: two-thirds
      - stat: ~30 B
        title: Per shot
        text: A shot request is packed into about 30 bytes of binary.
      - stat: 1 seed
        title: Per blast
        text: Shotgun pellets are rebuilt from one seed on every machine, instead of being sent one by one.
      - title: Pooled
        text: Bolts, sounds and impacts are reused, never created and destroyed for each shot.
      - title: Batched and culled
        text: Every bolt in flight moves in one bulk update, and shots far from your camera aren't drawn at all.

  - eyebrow: Netcode
    title: Fair at any ping.
    text: Your client runs the same rules as the server, so firing never waits for a round trip and exploiters never get the final say.
    tiles:
      - stat: 0.4 s
        title: Lag compensation
        text: Hitboxes are rewound for every shot, so it lands on what the shooter saw.
        size: half
      - title: Checked, but forgiving
        text: Shots through walls, from impossible positions or faster than the weapon fires are rejected. Shots bunched up by a shaky connection still count.
        size: half

  - eyebrow: Ballistics
    title: Bolts you can see.
    tiles:
      - title: Bolts or hitscan
        text: Simulated bolts with optional drop for grenades, or instant hitscan, chosen per mode.
      - title: Point-blank ready
        text: Bolts leave the barrel slowly and snap to full speed, so even close shots are visible.
      - title: Muzzle catch-up
        text: Turn fast while firing and bolts still leave the barrel, then merge onto their true path.

  - eyebrow: Arsenal
    title: From sidearms to miniguns.
    text: Every weapon is one readable config table. Combine the building blocks and you have a new one.
    tiles:
      - title: Modes and attachments
        text: A rifle can carry a sniper barrel and a launcher. Switching modes swaps the pieces by hand, each with its own magazine or heat.
        size: half
      - title: Mods
        text: Burst kits, incendiary rounds, silencers. Install them on a single weapon from a shop or workbench.
        size: half
      - title: Heat or ammo
        text: Overheating and venting, or magazines that drop and get replaced.
      - title: Miniguns and dual pistols
        text: Barrels that spin up before they fire, and a gun in each hand firing in turn.
      - title: Scopes and explosives
        text: Zoomed scope overlays, and rockets with damage falloff and knockback.

  - eyebrow: Feel
    title: Carried, drawn, felt.
    tiles:
      - title: Holsters
        text: Rifles sit on the back, pistols on the hip, and the hand reaches back to draw them. Add holster spots to any morph.
        size: half
      - title: Three camera views
        text: Over the shoulder, first person with full arms, or the classic camera. Mouse, gamepad or touch.
        size: half
      - title: Hits that hit back
        text: Burn, stun, knockback and ragdoll, for players and NPCs.
      - title: Aim tilt
        text: Torso, head and arms follow your aim, and everyone else sees it.
      - title: Feedback
        text: Hit markers and kill confirmations, with their own sounds for every damage type.

  - eyebrow: Beyond players
    title: Built to be built on.
    tiles:
      - title: NPCs, turrets and vehicles
        text: Give any model a weapon and fire it from code, with the same damage, effects and visuals.
        size: half
      - title: Swap the UI
        text: Weapon logic never touches the interface. Replace one UI pack and every weapon gets a new look.
        size: half

relations:
  - product: triton-framework
    role: Required
    text: Loads the Weapon System and carries every shot between players and the server over its networking. It also handles sprinting and the speed limits that slow you down while a heavy weapon spins up.
---
