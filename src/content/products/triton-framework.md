---
title: Triton Framework
tagline: The free foundation every tripleManta system plugs into.
summary: "A free framework that connects your game's systems. Drop it into your place and it runs: your modules find and talk to each other on their own, and the networking is fast and protected from the start. Every tripleManta system plugs straight in."
notice: Triton is in development. Everything shown here may change before release.
kind: framework
status: free
price: Free
polarProductId: 47b6c4bc-7b0d-4db7-a6b7-bffbd04af180
checkoutUrl: https://buy.polar.sh/polar_cl_9M2mHriUT0S1PXLaFpZcVwOWwwQgIe0DN0Ety0y0Ijh
docs: /docs/triton/getting-started
docsDir: triton
icon: layers
logo: /triton.svg
hue: ["#0a1f5c", "#134a5a"]
featured: true
order: 1
features:
  - title: Easy setup
    text: Drop it into your place and press play. No scripts to write.
  - title: Modules that talk
    text: Every part of your game can reach every other part, without wiring.
  - title: Advanced networking
    text: Compact, protected messages between the server and players.
  - title: Movement included
    text: Sprinting and speed limits that work on every device.

overview:
  - eyebrow: On the way
    pinned: true
    title: What's next.
    text: Triton is in active development. These are planned, but not finished yet.
    tiles:
      - title: Player data and stats
        text: Saved player data, with leaderstats support.
        size: half
        badge: Planned
      - title: Notifications and top bar
        text: Built-in notifications and top bar buttons for your systems.
        size: half
        badge: Planned
      - title: Module marketplace
        text: Free extra modules to drop in when you need them.
        size: half
        badge: Planned
      - title: Crouch and roll
        text: More ways to move, on top of sprinting.
        size: half
        badge: Planned

  - eyebrow: Setup
    title: Drop it in. Press play.
    text: You don't need to be a programmer to get started.
    tiles:
      - title: Drag and drop
        text: Put Triton's folders into your place and everything inside loads by itself, in the right order. There's no startup script to write or keep up to date.
        size: two-thirds
      - title: Tells you what's wrong
        text: If a piece is missing, Triton says so in the output and tells you where to look.
      - title: Add more, the same way
        text: Installing another tripleManta system works exactly like installing Triton.
        size: half
      - title: Settings in one place
        text: Change how things behave in readable settings files, without touching any code.
        size: half

  - eyebrow: Communication
    title: Your systems, talking to each other.
    text: Triton connects every part of your game, so they work together without glue code.
    tiles:
      - title: Everything can reach everything
        text: Every module gets the rest of the game handed to it. Your weapons know about your NPCs, your menu knows about your weapons, and nobody has to wire them up.
        size: two-thirds
      - title: Ready in the right order
        text: Modules set themselves up first and start once everything is loaded, so nothing runs before what it needs.
      - title: Every player covered
        text: Modules can run their own setup for each player who joins, including the ones already in the game.
        size: full

  - eyebrow: Networking
    title: Networking that holds up.
    text: Messages between the server and players are fast, small and hard to abuse.
    tiles:
      - title: Packed small
        text: Messages are packed into compact binary instead of loose tables, so busy games send less data.
        size: half
      - title: Protected
        text: Every message can limit how often a player may send it. Exploiters spamming the server get nowhere.
        size: half
      - title: Clearly defined
        text: Each message is declared once with exactly what it carries, and the server and players share that definition.
        size: half
      - title: A fast lane
        text: Values that change constantly, like where a player aims, can go over unreliable channels, so they never hold up the important messages.
        size: half

  - eyebrow: Movement
    title: Ready to run.
    text: Movement that feels right on every device, included.
    tiles:
      - title: Sprint
        text: Hold to sprint, or tap to keep going until you stop. The view widens as you speed up. Works on keyboard, gamepad and touch.
      - title: Speed limits
        text: Any system can slow a player down for a moment, like a heavy weapon spinning up. The slowest limit wins.
      - title: Strafing that works
        text: Avatar animation packs often break Roblox's sideways walking animations. Triton fixes them for you.

relations:
  - product: weapon-system
    role: Optional
    text: Adds sci-fi blasters on top of Triton. Every shot travels over Triton's networking, and heavy weapons slow players down through Triton's movement.
---
