import React from 'react';

interface MobPixelAvatarProps {
  type: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

interface PixelSpriteDef {
  grid: string[];
  palette: Record<string, string>;
  bgClass?: string;
  borderClass?: string;
  glowColor?: string;
}

/**
 * Authentic Minecraft Java Edition mob pixel art sprites.
 * Each character in `grid` maps to a color in `palette` (`.` = transparent).
 */
const MOB_SPRITES: Record<string, PixelSpriteDef> = {
  // 1. Creeper (Authentic 8x8 mottled green texture + iconic face inside 10x10 frame)
  creeper: {
    bgClass: 'bg-[#193b14]',
    borderClass: 'border-[#2d7a24]',
    glowColor: 'shadow-[0_0_8px_rgba(74,222,128,0.45)]',
    palette: {
      a: '#48a83b',
      b: '#5cc44e',
      c: '#3a8f2e',
      d: '#76d968',
      e: '#2d7523',
      k: '#0b0e0a',
    },
    grid: [
      '..........',
      '.abcaadba.',
      '.bdkkckkb.',
      '.cdkkakke.',
      '.abcckkca.',
      '.dckkkkbd.',
      '.abkkkkca.',
      '.bckabkkb.',
      '.eacbdcae.',
      '..........',
    ],
  },

  // 2. Zombie (Dark green hair + mottled green face + dark rectangular eyes + square nose)
  zombie: {
    bgClass: 'bg-[#1a3319]',
    borderClass: 'border-[#3e6b38]',
    glowColor: 'shadow-[0_0_8px_rgba(34,197,94,0.35)]',
    palette: {
      h: '#2c4d25', // hair dark
      i: '#385e2f', // hair mid
      a: '#4e8042', // skin base
      b: '#5c944e', // skin light
      c: '#3f6934', // skin shade
      n: '#325428', // nose
      k: '#111411', // black eyes
      m: '#284521', // mouth
    },
    grid: [
      '..........',
      '.hhiihhii.',
      '.hbaabich.',
      '.abccabca.',
      '.akkbbkka.',
      '.abcnncba.',
      '.cammnmac.',
      '.abmmmmba.',
      '.caabccab.',
      '..........',
    ],
  },

  // 3. Skeleton (Mottled bone white/gray + 2x1 black eyes + gray nose + wide dark jaw)
  skeleton: {
    bgClass: 'bg-[#2e3236]',
    borderClass: 'border-[#94a3b8]',
    glowColor: 'shadow-[0_0_6px_rgba(203,213,225,0.35)]',
    palette: {
      a: '#e2e4e6',
      b: '#cfd3d6',
      c: '#b5babf',
      n: '#6e7378',
      k: '#1a1a1c',
      t: '#4a4e52',
    },
    grid: [
      '..........',
      '.aabccbaa.',
      '.abaaabba.',
      '.bcabcbca.',
      '.akkbbkka.',
      '.abcnncba.',
      '.cbkkkkbc.',
      '.akbtkbka.',
      '.cbbaabbc.',
      '..........',
    ],
  },

  // 4. Enderman (Pitch black textured head + signature 3px wide bright magenta-purple eyes)
  enderman: {
    bgClass: 'bg-[#09070d]',
    borderClass: 'border-[#9333ea]',
    glowColor: 'shadow-[0_0_10px_rgba(192,132,252,0.55)]',
    palette: {
      a: '#121216',
      b: '#1c1c22',
      c: '#0b0b0e',
      p: '#c026d3', // outer purple eye
      w: '#fce7f3', // bright inner pupil
    },
    grid: [
      '..........',
      '.abcbaaca.',
      '.bcacbbca.',
      '.aabcbcaa.',
      '.pwpaapwp.',
      '.abcaacba.',
      '.caabbcac.',
      '.bcacacba.',
      '.aacbbcaa.',
      '..........',
    ],
  },

  // 5. Warden (12x12: Dark sculk blue head + wide glowing cyan antlers + gaping jaw)
  warden: {
    bgClass: 'bg-[#051821]',
    borderClass: 'border-[#06b6d4]',
    glowColor: 'shadow-[0_0_12px_rgba(34,211,238,0.6)]',
    palette: {
      s: '#0b222c', // dark slate-teal
      t: '#113442', // mid teal
      c: '#0e7490', // sculk antler base
      g: '#22d3ee', // glowing cyan antler tip
      b: '#d6cfb8', // pale bone jaw
      k: '#040c10', // mouth cavity
      e: '#67e8f9', // soul glow inside mouth
    },
    grid: [
      '.g........g.',
      '.gc......cg.',
      '.ctc....ctc.',
      '..cstssstc..',
      '..stssssst..',
      '..ssbbbbss..',
      '..sbekkebs..',
      '..sbkkkebs..',
      '..ssbbbbss..',
      '..sttsttss..',
      '...ssggss...',
      '............',
    ],
  },

  // 6. Ender Dragon (12x12: Black scaly snout + horns + bright purple eyes + nostrils)
  dragon: {
    bgClass: 'bg-[#120b1c]',
    borderClass: 'border-[#a855f7]',
    glowColor: 'shadow-[0_0_12px_rgba(168,85,247,0.6)]',
    palette: {
      a: '#18181f', // dark scale
      b: '#272732', // mid gray scale
      h: '#464655', // horn
      p: '#c026d3', // purple eye
      w: '#f0abfc', // bright eye highlight
      n: '#383844', // snout ridge
    },
    grid: [
      '..h......h..',
      '..hh....hh..',
      '..bhaaaahb..',
      '..aaaaaaaa..',
      '..apwaawpa..',
      '..abaaaaba..',
      '...nnbbnn...',
      '...nannna...',
      '...naaaan...',
      '...nbbbbn...',
      '....aaaa....',
      '............',
    ],
  },

  // 7. Wither (12x12: Three charred skeleton heads + glowing white eyes)
  wither: {
    bgClass: 'bg-[#0f0f12]',
    borderClass: 'border-[#52525b]',
    glowColor: 'shadow-[0_0_10px_rgba(161,161,170,0.45)]',
    palette: {
      a: '#252529',
      b: '#37373d',
      c: '#18181b',
      w: '#f8fafc',
      g: '#94a3b8',
    },
    grid: [
      '............',
      '....aaaa....',
      '...aabbaa...',
      '.aaaawawa.aa',
      '.awaaagaaaaw',
      '.acccbbbbcca',
      '.aaaaacccaaa',
      '..cc.abbb.cc',
      '.....acbb...',
      '.....acbb...',
      '....aaccaa..',
      '............',
    ],
  },

  // 8. Elder Guardian (12x12: Pale slate-cream body + giant cyan/red eye + dark spikes)
  elder_guardian: {
    bgClass: 'bg-[#1e293b]',
    borderClass: 'border-[#94a3b8]',
    glowColor: 'shadow-[0_0_10px_rgba(148,163,184,0.5)]',
    palette: {
      a: '#d6d1ca', // pale cream body
      b: '#b4afa8', // shadow body
      s: '#4f5d6b', // dark teal spikes
      w: '#ffffff', // eye sclera
      i: '#2b7a94', // blue-teal iris
      k: '#111827', // pupil
      r: '#ef4444', // red glint
      y: '#cbb99d', // brow ridge
    },
    grid: [
      's..........s',
      '.s..aaaa..s.',
      '..saaabbas..',
      '..ayyyyyya..',
      '..aawwwaaa..',
      '.bawikwwaab.',
      '.bawwkraaab.',
      '..aawwwaaa..',
      '..abbbbbba..',
      '.s.abbbba.s.',
      's...ssss...s',
      '............',
    ],
  },

  // 9. Guardian (12x12: Prismarine teal cube + orange spikes + giant orange-rimmed eye)
  guardian: {
    bgClass: 'bg-[#0b3b36]',
    borderClass: 'border-[#f97316]',
    glowColor: 'shadow-[0_0_8px_rgba(249,115,22,0.5)]',
    palette: {
      a: '#548c82',
      b: '#3f7068',
      o: '#ea7b2f', // orange spike
      w: '#ffffff',
      i: '#1d4d48',
      k: '#111827',
      r: '#dc2626',
    },
    grid: [
      'o..........o',
      '.o..aaaa..o.',
      '..oaaabbao..',
      '..abbbbbba..',
      '..aawwwaaa..',
      '.bawwkwwaab.',
      '.bawwrwaaab.',
      '..aawwwaaa..',
      '..abbbbbba..',
      '.o.abbbba.o.',
      'o...oooo...o',
      '............',
    ],
  },

  // 10. Breeze (12x12: Periwinkle wind spirit + bushy glowing eyebrows + swirling wind vortex)
  breeze: {
    bgClass: 'bg-[#0c2138]',
    borderClass: 'border-[#38bdf8]',
    glowColor: 'shadow-[0_0_10px_rgba(56,189,248,0.55)]',
    palette: {
      a: '#9cb2e6', // head sky-violet
      b: '#7b92cc', // shade
      e: '#33447d', // dark brow
      w: '#e0f2fe', // bright eyes
      y: '#fef08a', // yellow spark
      v: '#bae6fd', // vortex swirl
    },
    grid: [
      '............',
      '...aaaaaa...',
      '..aeebbbea..',
      '..aewaawea..',
      '..aayaaaya..',
      '..abbbbbba..',
      '...bbbbbb...',
      '.vv..aa..vv.',
      '..vvvvvvvv..',
      '...vv..vv...',
      '....vvvv....',
      '............',
    ],
  },

  // 11. Blaze (12x12: Golden yellow fiery cube + dark soot face + white-hot eyes + floating rods)
  blaze: {
    bgClass: 'bg-[#421f04]',
    borderClass: 'border-[#f59e0b]',
    glowColor: 'shadow-[0_0_10px_rgba(245,158,11,0.6)]',
    palette: {
      a: '#f59e0b',
      b: '#fbbf24',
      c: '#b45309',
      k: '#3d1904',
      w: '#fef08a',
      r: '#ea580c',
    },
    grid: [
      '............',
      '...bbbbbb...',
      '..baabbaab..',
      '..akwbbwka..',
      '..acccccca..',
      '..abrccrba..',
      'r..cccccc..r',
      'b..r....r..b',
      'b..b....b..b',
      'c..c....c..c',
      '....r..r....',
      '............',
    ],
  },

  // 12. Ghast (12x12: Crisp white cube + closed weeping eyes + gray tear streaks + tentacles)
  ghast: {
    bgClass: 'bg-[#2a1215]',
    borderClass: 'border-[#e2e8f0]',
    glowColor: 'shadow-[0_0_8px_rgba(248,250,252,0.45)]',
    palette: {
      a: '#f4f4f5', // pure white
      b: '#e4e4e7', // light gray
      t: '#a1a1aa', // tear streak
      k: '#27272a', // eyes/mouth
      r: '#dc2626', // red angry eye line
      g: '#71717a', // tentacle
    },
    grid: [
      '............',
      '.aaaaaaaaaa.',
      '.abaaaaaaab.',
      '.akkbaabkka.',
      '.attbkkbtta.',
      '.attakkatta.',
      '.abbbkkbbba.',
      '.aaaaaaaaaa.',
      '.g.g.gg.g.g.',
      '.g.g.bb.g.g.',
      '..g..g...g..',
      '............',
    ],
  },

  // 13. Piglin (Warm tan face + floppy ears + snout + white tusks)
  piglin: {
    bgClass: 'bg-[#3d1e0a]',
    borderClass: 'border-[#ea580c]',
    glowColor: 'shadow-[0_0_6px_rgba(234,88,12,0.4)]',
    palette: {
      a: '#e2a880',
      b: '#c98862',
      e: '#b0704c', // ear shadow
      s: '#f0baa0', // snout pink-tan
      k: '#1f140e',
      w: '#ffffff',
      t: '#faf5e8', // tusks
    },
    grid: [
      '............',
      '..aaaaaaaa..',
      '.eabbbbbbae.',
      '.eabwaawbae.',
      '.ebakbbkabe.',
      '.b.ssssss.b.',
      '...skssks...',
      '...tsssst...',
      '...tbbbbt...',
      '............',
    ],
  },

  // 14. Piglin Brute (Darker tan face + diagonal scar + dark charcoal tunic + fierce tusks)
  brute: {
    bgClass: 'bg-[#2e1608]',
    borderClass: 'border-[#eab308]',
    glowColor: 'shadow-[0_0_8px_rgba(234,179,8,0.5)]',
    palette: {
      a: '#d99b72',
      b: '#bc7b54',
      e: '#9e5d3a', // ear shadow
      d: '#45281c', // eyepatch / scar
      s: '#e8aa8e',
      k: '#170f0b',
      w: '#ffffff',
      t: '#fef3c7', // ivory tusks
      y: '#eab308', // gold band
    },
    grid: [
      '............',
      '..ddddaaaa..',
      '.bdddabbbae.',
      '.bdkwaawbae.',
      '.bbakbbkabe.',
      '.b.ssssss.b.',
      '...skssks...',
      '...tsssst...',
      '..yytbbtyy..',
      '............',
    ],
  },

  // 15. Zombified Piglin (Asymmetrical half zombie green / half piglin pink + exposed bone skull)
  zombified_piglin: {
    bgClass: 'bg-[#223316]',
    borderClass: 'border-[#10b981]',
    glowColor: 'shadow-[0_0_8px_rgba(16,185,129,0.45)]',
    palette: {
      z: '#5a8e4c', // rotten zombie green
      g: '#3f6934', // dark zombie green
      p: '#e2a880', // piglin flesh
      e: '#b0704c', // piglin ear shadow
      s: '#f0baa0', // snout
      b: '#e5e5e5', // exposed bone skull
      k: '#171717',
      w: '#ffffff',
      t: '#f5f5dc',
    },
    grid: [
      '............',
      '..ppppbbbb..',
      '.eppppzzbzg.',
      '.epwkpzkzzg.',
      '.epppzzzgze.',
      '.p.sssggg.g.',
      '...sksskg...',
      '...tssssg...',
      '...tbbbbg...',
      '............',
    ],
  },

  // 16. Spider (Mottled dark gray-brown + 8 glowing red eyes + fangs)
  spider: {
    bgClass: 'bg-[#171416]',
    borderClass: 'border-[#dc2626]',
    glowColor: 'shadow-[0_0_8px_rgba(220,38,38,0.45)]',
    palette: {
      a: '#363033',
      b: '#262124',
      c: '#453e42',
      r: '#ef4444',
      h: '#fca5a5', // bright glint
      f: '#1c181a',
    },
    grid: [
      '............',
      '..abcaacba..',
      '.rcabbbbacr.',
      '.bcrrrrrrbc.',
      '..rhaaaahr..',
      '..rrabbbrr..',
      '..acbbbbca..',
      '..af.ff.fa..',
      '............',
    ],
  },

  // 17. Cave Spider (Deep oceanic teal + 8 bright crimson red eyes)
  cave_spider: {
    bgClass: 'bg-[#072629]',
    borderClass: 'border-[#14b8a6]',
    glowColor: 'shadow-[0_0_8px_rgba(20,184,166,0.5)]',
    palette: {
      a: '#0f4c54',
      b: '#09353b',
      c: '#18636d',
      r: '#ef4444',
      h: '#fecaca',
      f: '#062024',
    },
    grid: [
      '............',
      '..abcaacba..',
      '.rcabbbbacr.',
      '.bcrrrrrrbc.',
      '..rhaaaahr..',
      '..rrabbbrr..',
      '..acbbbbca..',
      '..af.ff.fa..',
      '............',
    ],
  },

  // 18. Slime (Translucent bright green outer jelly + darker core + offset square eyes)
  slime: {
    bgClass: 'bg-[#1a3d14]',
    borderClass: 'border-[#4ade80]',
    glowColor: 'shadow-[0_0_8px_rgba(74,222,128,0.5)]',
    palette: {
      o: '#83d66b', // outer translucent jelly
      i: '#57a842', // inner darker slime
      k: '#1c2b17', // black eye/mouth
    },
    grid: [
      '............',
      '.oooooooooo.',
      '.oiiiiiiiio.',
      '.oikkiiikko.',
      '.oikkiiikko.',
      '.oiiiiiiiio.',
      '.oiiiikiiio.',
      '.oiiiiiiiio.',
      '.oooooooooo.',
      '............',
    ],
  },

  // 19. Magma Cube (Charred obsidian crust + molten orange/yellow fiery slits)
  magma_cube: {
    bgClass: 'bg-[#290905]',
    borderClass: 'border-[#ea580c]',
    glowColor: 'shadow-[0_0_10px_rgba(234,88,12,0.6)]',
    palette: {
      a: '#2c0d0d', // obsidian crust
      b: '#451414',
      o: '#f97316', // magma orange
      y: '#facc15', // molten yellow eye
    },
    grid: [
      '............',
      '.aaaaaaaaaa.',
      '.abbbbbbbaa.',
      '.aayybbbyya.',
      '.aooooooooa.',
      '.abbbbbbbaa.',
      '.aooooooooa.',
      '.abbbbbbbaa.',
      '.aaaaaaaaaa.',
      '............',
    ],
  },

  // 20. Witch (Pointy purple-black hat + green band + pale villager face + wart nose)
  witch: {
    bgClass: 'bg-[#231036]',
    borderClass: 'border-[#9333ea]',
    glowColor: 'shadow-[0_0_8px_rgba(147,51,234,0.45)]',
    palette: {
      h: '#2d2633', // hat
      b: '#3b7336', // hat band
      s: '#a19898', // pale nose/face
      d: '#857d7d', // shade
      k: '#1f1c21', // unibrow
      p: '#a855f7', // purple eyes
      g: '#38a138', // green nose wart
    },
    grid: [
      '.....hh.....',
      '....hhhh....',
      '...bbbbbb...',
      '.hhhhhhhhhh.',
      '..sskkkkss..',
      '..sppsspps..',
      '..dddssddd..',
      '...ssgs.....',
      '...ssss.....',
      '............',
    ],
  },

  // 21. Evoker (Gray illager + unibrow + bright emerald eyes + gold robe trim)
  evoker: {
    bgClass: 'bg-[#22262e]',
    borderClass: 'border-[#eab308]',
    glowColor: 'shadow-[0_0_8px_rgba(234,179,8,0.45)]',
    palette: {
      a: '#8e9696',
      b: '#778080',
      k: '#212424',
      g: '#22c55e', // emerald eyes
      w: '#ffffff',
      y: '#eab308', // gold trim
      r: '#1f2024',
    },
    grid: [
      '............',
      '..aaaaaaaa..',
      '..abbbbbba..',
      '..akkkkkka..',
      '..agwaawga..',
      '..abaaabba..',
      '..bbbaabbb..',
      '..ryyaayyr..',
      '...rraarr...',
      '............',
    ],
  },

  // 22. Pillager (Gray illager + dark hood + cyan/gray eyes + cross-nose)
  pillager: {
    bgClass: 'bg-[#26292e]',
    borderClass: 'border-[#64748b]',
    glowColor: 'shadow-[0_0_6px_rgba(100,116,139,0.4)]',
    palette: {
      a: '#8d9494',
      b: '#757c7c',
      h: '#3e3936', // dark hood/brow
      k: '#1e2021',
      c: '#38bdf8',
      w: '#ffffff',
    },
    grid: [
      '............',
      '..hhhhhhhh..',
      '..haaaaaah..',
      '..akkkkkka..',
      '..acwaawca..',
      '..abaaabba..',
      '..bbbaabbb..',
      '...bbaabb...',
      '............',
    ],
  },

  // 23. Vindicator (Gray illager + fierce blue eyes + big nose + cyan shirt collar)
  vindicator: {
    bgClass: 'bg-[#212730]',
    borderClass: 'border-[#60a5fa]',
    glowColor: 'shadow-[0_0_6px_rgba(96,165,250,0.4)]',
    palette: {
      a: '#919999',
      b: '#788080',
      k: '#1d1f21',
      e: '#3b82f6',
      w: '#ffffff',
      c: '#0e7490', // cyan shirt collar
    },
    grid: [
      '............',
      '..aaaaaaaa..',
      '..abbbbbba..',
      '..akkkkkka..',
      '..aewaawea..',
      '..abaaabba..',
      '..bbbaabbb..',
      '..cccaaccc..',
      '............',
    ],
  },

  // 24. Vex (1.19.3+ redesigned mischievous ghostly light-blue winged sprite)
  vex: {
    bgClass: 'bg-[#102642]',
    borderClass: 'border-[#60a5fa]',
    glowColor: 'shadow-[0_0_8px_rgba(96,165,250,0.5)]',
    palette: {
      a: '#9ec4eb',
      b: '#7ba3cf',
      r: '#ef4444', // angry red glow eyes
      w: '#ffffff',
      k: '#1e3a5f',
    },
    grid: [
      '............',
      '..aa....aa..',
      '..aaaaaaaa..',
      '.aabbbbbbaa.',
      '..akbaabka..',
      '..arwaawra..',
      '..abbbbbba..',
      '...bkkkkb...',
      '............',
    ],
  },

  // 25. Ravager (12x12: Huge iron-gray bull beast + thick curved horns + saddle harness)
  ravager: {
    bgClass: 'bg-[#1f2429]',
    borderClass: 'border-[#64748b]',
    glowColor: 'shadow-[0_0_10px_rgba(100,116,139,0.5)]',
    palette: {
      h: '#2d2926', // horns
      t: '#443e3a',
      a: '#5d6369', // slate head
      b: '#464b50',
      e: '#38bdf8', // eyes
      w: '#ffffff', // eye sclera
      i: '#8e969e', // iron snout nose
      k: '#1b1d1f',
    },
    grid: [
      '.hh......hh.',
      '.ht......th.',
      '.htaaaaaaht.',
      '..aaaaaaaa..',
      '..akkkkkka..',
      '..aewbbwea..',
      '..abbiibba..',
      '..bbbiibbb..',
      '..bkkkkkkb..',
      '...bbbbbb...',
      '............',
    ],
  },

  // 26. Shulker (Purple purpur shell top & bottom + pale cream inner creature with black eyes)
  shulker: {
    bgClass: 'bg-[#2a123b]',
    borderClass: 'border-[#c084fc]',
    glowColor: 'shadow-[0_0_8px_rgba(192,132,252,0.5)]',
    palette: {
      p: '#9b6b9b', // purpur top
      d: '#764976', // purpur shadow
      l: '#b689b6', // purpur highlight
      c: '#efe6c8', // inner shulker cream head
      k: '#1f1916',
    },
    grid: [
      '............',
      '.llllllllll.',
      '.pppppppppp.',
      '.dddddddddd.',
      '..dccccccd..',
      '..dckcckcd..',
      '..dccccccd..',
      '.dddddddddd.',
      '.pppppppppp.',
      '............',
    ],
  },

  // 27. Phantom (Dark indigo winged ray face + bone snout + glowing emerald green eyes)
  phantom: {
    bgClass: 'bg-[#101829]',
    borderClass: 'border-[#22c55e]',
    glowColor: 'shadow-[0_0_8px_rgba(34,197,94,0.5)]',
    palette: {
      a: '#4a5a85',
      b: '#374469',
      m: '#cbd5e1', // exposed bone skull mask
      g: '#22c55e', // glowing green eyes
      w: '#86efac',
    },
    grid: [
      '............',
      '.aabbbbbbaa.',
      'aabbbmmbbbaa',
      '.bggmmmmggb.',
      '.bwwmmmmwwb.',
      '..bbmmmmbb..',
      '..aaaaaaaa..',
      '............',
    ],
  },

  // 28. Drowned (Teal-cyan mossy zombie + bright glowing cyan eyes & mouth)
  drowned: {
    bgClass: 'bg-[#083033]',
    borderClass: 'border-[#22d3ee]',
    glowColor: 'shadow-[0_0_8px_rgba(34,211,238,0.5)]',
    palette: {
      a: '#4f8c7d',
      b: '#3c7063',
      v: '#264d43', // seaweed dark
      c: '#67e8f9', // glowing cyan eyes
      w: '#cffafe',
    },
    grid: [
      '............',
      '..vvvbbaav..',
      '..vbbaabav..',
      '..accbbcca..',
      '..awwbbwwa..',
      '..vbvccvbv..',
      '..abccccba..',
      '..vvbbbbvv..',
      '............',
    ],
  },

  // 29. Husk (Desert sand mummy zombie + tattered brown forehead + deep dark eyes)
  husk: {
    bgClass: 'bg-[#3b2e16]',
    borderClass: 'border-[#d97706]',
    glowColor: 'shadow-[0_0_6px_rgba(217,119,6,0.4)]',
    palette: {
      w: '#756242', // mummy wrap
      a: '#ad996e', // dry skin
      b: '#8f7c54',
      k: '#1c160c',
      m: '#54452b',
    },
    grid: [
      '............',
      '..wwwwwwww..',
      '..waabaaaw..',
      '..abbbbbba..',
      '..akkbbkka..',
      '..abammaba..',
      '..bammmmab..',
      '..aaabbaaa..',
      '............',
    ],
  },

  // 30. Stray (Tattered frost hood + pale cyan-gray skull + bright ice-white glowing eyes)
  stray: {
    bgClass: 'bg-[#1a2c38]',
    borderClass: 'border-[#38bdf8]',
    glowColor: 'shadow-[0_0_8px_rgba(56,189,248,0.5)]',
    palette: {
      h: '#46545c', // tattered hood
      a: '#9eb4bd', // pale frost skull
      b: '#7c929c',
      k: '#1c2429',
      i: '#e0f2fe', // glowing ice eyes
    },
    grid: [
      '............',
      '..hhhhhhhh..',
      '.hhaaaaaahh.',
      '.habbbbbbah.',
      '.hakibbbika.',
      '.haabkkbaah.',
      '.hbkkkkkkbh.',
      '..hhbbbhhh..',
      '............',
    ],
  },

  // 31. Bogged (1.21 mossy swamp skeleton + red & brown mushrooms growing on head)
  bogged: {
    bgClass: 'bg-[#223012]',
    borderClass: 'border-[#84cc16]',
    glowColor: 'shadow-[0_0_8px_rgba(132,204,22,0.5)]',
    palette: {
      r: '#dc2626', // red mushroom
      w: '#ffffff', // mushroom spot
      m: '#78350f', // brown mushroom
      s: '#6a7a4b', // mossy skull
      d: '#4d5c33', // dark moss
      k: '#1a210f',
    },
    grid: [
      '..rw....mm..',
      '..rr....mm..',
      '..ssssdsss..',
      '..sddsssds..',
      '..skksskks..',
      '..sdskksds..',
      '..sskkkkss..',
      '..ddssssdd..',
      '............',
    ],
  },

  // 32. Silverfish (Segmented spiky silver-gray stone pest)
  silverfish: {
    bgClass: 'bg-[#262a30]',
    borderClass: 'border-[#94a3b8]',
    glowColor: 'shadow-[0_0_6px_rgba(148,163,184,0.4)]',
    palette: {
      a: '#cbd5e1',
      b: '#94a3b8',
      c: '#64748b',
      k: '#0f172a',
    },
    grid: [
      '............',
      '..a......a..',
      '...bccccb...',
      '..bbbbbbbb..',
      '.bbkbbbbkbb.',
      '..cccccccc..',
      '..abbbbbba..',
      '...ccbbcc...',
      '....a..a....',
      '............',
    ],
  },

  // 33. Endermite (Tiny dark purple segmented void mite + glowing violet eye)
  endermite: {
    bgClass: 'bg-[#230b2e]',
    borderClass: 'border-[#a855f7]',
    glowColor: 'shadow-[0_0_8px_rgba(168,85,247,0.5)]',
    palette: {
      a: '#581c87',
      b: '#3b0764',
      c: '#7e22ce',
      e: '#f43f5e', // glowing ruby-pink eye
    },
    grid: [
      '............',
      '....cccc....',
      '...aaaaaa...',
      '..abebbbba..',
      '..aaaaaaaa..',
      '...bbbbbb...',
      '....aaaa....',
      '............',
    ],
  },

  // 34. Wither Skeleton (Charred soot-black skull + pale gray eyes & mouth)
  wither_skeleton: {
    bgClass: 'bg-[#121010]',
    borderClass: 'border-[#52525b]',
    glowColor: 'shadow-[0_0_8px_rgba(82,82,91,0.5)]',
    palette: {
      a: '#2b2828',
      b: '#1f1c1c',
      c: '#383434',
      e: '#a1a1aa', // pale gray eyes
      k: '#121010',
    },
    grid: [
      '............',
      '..aabccbaa..',
      '..abaaabba..',
      '..bcabcbca..',
      '..aeebbeea..',
      '..abckkcba..',
      '..cbkkkkbc..',
      '..aeekeeea..',
      '............',
    ],
  },

  // 35. Hoglin (Wide reddish-brown nether boar + dark crest + big upward ivory tusks)
  hoglin: {
    bgClass: 'bg-[#3b180b]',
    borderClass: 'border-[#c2410c]',
    glowColor: 'shadow-[0_0_8px_rgba(194,65,12,0.5)]',
    palette: {
      m: '#3b2114', // dark bristly mane
      a: '#b86342', // crimson boar skin
      b: '#914629',
      w: '#ffffff', // eyes
      k: '#1f100a',
      t: '#fef3c7', // massive curved tusks
    },
    grid: [
      '....mmmm....',
      '..aammmmaa..',
      '.tbaaaaaabt.',
      '.tawbaabwat.',
      '.tbabbbbabt.',
      '.ttaaaaaatt.',
      '..bbkkkkbb..',
      '...bbbbbb...',
      '............',
    ],
  },

  // 36. Zoglin (Rotted olive-green undead boar + exposed bone/blood + glowing red eye)
  zoglin: {
    bgClass: 'bg-[#1d2911]',
    borderClass: 'border-[#84cc16]',
    glowColor: 'shadow-[0_0_8px_rgba(132,204,22,0.5)]',
    palette: {
      m: '#2b331b',
      a: '#6d7f46', // rotted green flesh
      b: '#4c5c2e',
      r: '#ef4444', // glowing undead eye
      k: '#1c1917',
      t: '#e7e5e4', // tusks
      s: '#b91c1c', // crimson decay
    },
    grid: [
      '....mmmm....',
      '..aammmmaa..',
      '.tbaaaaaabt.',
      '.tarbaabrat.',
      '.tbabssbabt.',
      '.ttaaaaaatt.',
      '..bbkkkkbb..',
      '...bbbbbb...',
      '............',
    ],
  },

  // 37. Creaking (1.21.4 Pale Garden: Asymmetrical pale bark head + 3 glowing amber eyes)
  creaking: {
    bgClass: 'bg-[#1a1c20]',
    borderClass: 'border-[#f97316]',
    glowColor: 'shadow-[0_0_10px_rgba(249,115,22,0.55)]',
    palette: {
      a: '#575a61', // pale oak bark
      b: '#3f4247', // deep bark crease
      c: '#747882', // ash highlight
      o: '#f97316', // glowing amber eye
      y: '#fde047', // bright pupil
    },
    grid: [
      '..c......a..',
      '.ca.aaaa.bc.',
      '..aabbbbaa..',
      '..aobaaabo..',
      '..aybaabya..',
      '..abbaoaba..',
      '..bbbaybbb..',
      '..aabbbbaa..',
      '..b.aaaa.b..',
      '............',
    ],
  },

  // 38. Sulfur Cube (26.2 Chaos Cubed: Crystalline yellow sulfur cube + cinnabar red core)
  sulfur_cube: {
    bgClass: 'bg-[#2b2005]',
    borderClass: 'border-[#eab308]',
    glowColor: 'shadow-[0_0_10px_rgba(234,179,8,0.6)]',
    palette: {
      y: '#facc15', // bright sulfur crystal
      a: '#ca8a04', // sulfur mid
      b: '#854d0e', // crust
      r: '#ef4444', // cinnabar glowing eye
      w: '#fef08a',
    },
    grid: [
      '............',
      '..yyyyyyyy..',
      '.yaywwwwyay.',
      '.yaryybbrya.',
      '.yayaaaaaya.',
      '.ybyyrrryby.',
      '.yabbbbbbay.',
      '..byyyyyyb..',
      '............',
    ],
  },

  // 39. Parched (1.21.11 Desert Skeleton: Sun-bleached sand-bone skull + dark tattered scarf)
  parched: {
    bgClass: 'bg-[#332a18]',
    borderClass: 'border-[#d6c394]',
    glowColor: 'shadow-[0_0_6px_rgba(214,195,148,0.45)]',
    palette: {
      a: '#dfd0a8', // sun-bleached bone
      b: '#bda87c', // sand shade
      d: '#786240', // dry scarf
      k: '#1c170f',
      n: '#8c7754',
    },
    grid: [
      '............',
      '..dddddddd..',
      '..daaaaaad..',
      '..abbbbbba..',
      '..akkbbkka..',
      '..abannaba..',
      '..dbkkkkbd..',
      '..dddddddd..',
      '............',
    ],
  },

  // 40. Camel Husk (1.21.11 Desert Undead Camel: Dry tan snout + droopy ears + hollow dark eyes)
  camel_husk: {
    bgClass: 'bg-[#2b2112]',
    borderClass: 'border-[#a88c5d]',
    glowColor: 'shadow-[0_0_6px_rgba(168,140,93,0.4)]',
    palette: {
      a: '#a88c5d',
      b: '#856b43',
      m: '#5e4b2d', // mummy patches
      k: '#1a140c',
      s: '#c4ab7d', // snout
    },
    grid: [
      '.mm......mm.',
      '.maaaaaaaam.',
      '..abbbbbba..',
      '..akbaabka..',
      '..amssssma..',
      '..asskkssa..',
      '..abssssba..',
      '...bbbbbb...',
      '............',
    ],
  },

  // 41. Zombie Nautilus (1.21.11 Deep Sea Undead Mount: Spiral bone shell + teal zombie tentacles)
  zombie_nautilus: {
    bgClass: 'bg-[#092922]',
    borderClass: 'border-[#34d399]',
    glowColor: 'shadow-[0_0_8px_rgba(52,211,153,0.45)]',
    palette: {
      s: '#e7dec8', // spiral shell
      d: '#b8aa8f', // shell ridge
      z: '#4e8a6b', // zombie teal skin
      g: '#336149', // dark seaweed
      r: '#ef4444', // undead eye
      k: '#111827',
    },
    grid: [
      '............',
      '..ssssssss..',
      '.ssddddssss.',
      '.sdssddsdss.',
      '.ssddddddss.',
      '..zzrkkrzz..',
      '..zggggggz..',
      '..z.z..z.z..',
      '............',
    ],
  },

  // 42. Iron Golem (Vine-patched pale iron face + brow ridge + glowing red eyes + long nose)
  iron_golem: {
    bgClass: 'bg-[#262b30]',
    borderClass: 'border-[#94a3b8]',
    glowColor: 'shadow-[0_0_8px_rgba(148,163,184,0.45)]',
    palette: {
      w: '#d6dce2', // iron plate
      g: '#adb7c2', // iron shade
      v: '#4d7c3f', // creeping vine
      b: '#6b7280', // heavy brow
      r: '#ef4444', // red eyes
      k: '#18181b',
      n: '#cbd5e1', // tall iron nose
    },
    grid: [
      '............',
      '..wwvwwgww..',
      '..wvvwwgww..',
      '..bbbbbbbb..',
      '..rkwnnwkr..',
      '..wwwnnwww..',
      '..ggwnnwgg..',
      '..wwkkkkww..',
      '............',
    ],
  },

  // 43. Copper Golem (Oxidizing orange-teal copper head + lightning rod antenna + teal eyes)
  copper_golem: {
    bgClass: 'bg-[#2b180e]',
    borderClass: 'border-[#f97316]',
    glowColor: 'shadow-[0_0_8px_rgba(249,115,22,0.5)]',
    palette: {
      l: '#fdba74', // rod bulb
      c: '#ea580c', // copper orange
      d: '#9a3412', // dark copper
      t: '#14b8a6', // oxidized teal patina / eyes
      n: '#c2410c', // nose
      k: '#1c1917',
    },
    grid: [
      '.....ll.....',
      '.....cc.....',
      '..tccccccd..',
      '..cccccccc..',
      '..ctknnkdc..',
      '..cccnndcc..',
      '..ddcnncdt..',
      '..ddttttdd..',
      '............',
    ],
  },

  // 44. Snow Golem (Carved pumpkin head + glowing grin + snowy torso collar)
  snow_golem: {
    bgClass: 'bg-[#172536]',
    borderClass: 'border-[#bae6fd]',
    glowColor: 'shadow-[0_0_8px_rgba(186,230,253,0.45)]',
    palette: {
      s: '#713f12', // pumpkin stem
      o: '#f97316', // pumpkin bright
      d: '#c2410c', // pumpkin groove
      k: '#1f1206', // carved face
      w: '#f8fafc', // snow body
      b: '#cbd5e1',
    },
    grid: [
      '.....ss.....',
      '..odoooood..',
      '..odoooood..',
      '..okkookko..',
      '..ooookooo..',
      '..okkkkkko..',
      '..doddddod..',
      '..wwwwwwww..',
      '..wbbwwbbw..',
    ],
  },

  // 45. Allay (Cyan winged fairy sprite + bright glowing oval eyes)
  allay: {
    bgClass: 'bg-[#082f49]',
    borderClass: 'border-[#38bdf8]',
    glowColor: 'shadow-[0_0_10px_rgba(56,189,248,0.6)]',
    palette: {
      c: '#38bdf8', // sky cyan
      l: '#bae6fd', // bright glow
      d: '#0284c7', // deep blue
      w: '#ffffff', // radiant eyes
      k: '#0369a1',
    },
    grid: [
      '............',
      '.ll.cccc.ll.',
      '.lc.cllc.cl.',
      '..dccccccd..',
      '..ccwccwcc..',
      '..ccwccwcc..',
      '...dccccd...',
      '....dddd....',
      '............',
    ],
  },

  // 46. Wolf (Pale gray lupine head + pointed ears + black nose + red collar)
  wolf: {
    bgClass: 'bg-[#242426]',
    borderClass: 'border-[#a8a29e]',
    glowColor: 'shadow-[0_0_8px_rgba(239,68,68,0.35)]',
    palette: {
      a: '#d6d3d1', // light fur
      b: '#a8a29e', // gray shade
      w: '#ffffff', // eye sclera
      k: '#1c1917', // pupil & nose
      s: '#e7e5e4', // snout
      r: '#dc2626', // tamed red collar
    },
    grid: [
      '..bb....bb..',
      '..baaaaaba..',
      '..aaaaaaaa..',
      '..wkbaaakw..',
      '..aassssaa..',
      '..bsskkssb..',
      '..bssssssb..',
      '..rrrrrrrr..',
      '............',
    ],
  },

  // 47. Axolotl (Cute pink amphibian face + triple side gills + wide dot eyes)
  axolotl: {
    bgClass: 'bg-[#3b0e28]',
    borderClass: 'border-[#f472b6]',
    glowColor: 'shadow-[0_0_8px_rgba(244,114,182,0.5)]',
    palette: {
      g: '#db2777', // feathery gills
      m: '#be185d',
      p: '#fbcfe8', // pale pink face
      a: '#f9a8d4', // pink shade
      k: '#1e1b4b', // dot eyes
    },
    grid: [
      '............',
      '.gg.pppp.gg.',
      'mg..pppp..gm',
      '.ggppppppgg.',
      'mgpkppppkpgm',
      '..pppppppp..',
      '..paaaaaap..',
      '...pppppp...',
      '............',
    ],
  },

  // 48. Happy Ghast (Friendly white cloud-square + sky-blue aviator goggles + happy smile)
  happy_ghast: {
    bgClass: 'bg-[#0c3547]',
    borderClass: 'border-[#7dd3fc]',
    glowColor: 'shadow-[0_0_10px_rgba(125,211,252,0.5)]',
    palette: {
      w: '#f8fafc', // pure white body
      g: '#e2e8f0', // soft gray shade
      b: '#0284c7', // blue harness strap
      l: '#38bdf8', // goggles glass
      k: '#334155', // happy closed eyes/smile
    },
    grid: [
      '............',
      '..bbbbbbbb..',
      '..bllbbllb..',
      '..wwwwwwww..',
      '..wkwwwwkw..',
      '..wwwwwwww..',
      '..gwwkkwwg..',
      '..w.w..w.w..',
      '............',
    ],
  },

  // 49. Bee (Chunky yellow/brown striped body + translucent wings + cute blue eyes)
  bee: {
    bgClass: 'bg-[#2e2405]',
    borderClass: 'border-[#facc15]',
    glowColor: 'shadow-[0_0_8px_rgba(250,204,21,0.5)]',
    palette: {
      w: '#e0f2fe', // wings
      y: '#facc15', // yellow fluff
      b: '#451a03', // dark stripes
      e: '#38bdf8', // cyan eyes
      k: '#1c1917',
    },
    grid: [
      '...ww..ww...',
      '..w.ybyb.w..',
      '..yyyybbyy..',
      '..yybyyyby..',
      '..ekyyyyke..',
      '..ekyyyyke..',
      '..yyyyyyyy..',
      '...bbbbbb...',
      '............',
    ],
  },

  // 50. Dolphin (Slate-blue ocean mammal + lighter belly & protruding snout)
  dolphin: {
    bgClass: 'bg-[#082438]',
    borderClass: 'border-[#60a5fa]',
    glowColor: 'shadow-[0_0_8px_rgba(96,165,250,0.45)]',
    palette: {
      a: '#64748b', // slate skin
      b: '#94a3b8', // highlight
      w: '#e2e8f0', // pale belly/snout
      k: '#0f172a', // eyes
      d: '#475569',
    },
    grid: [
      '.....dd.....',
      '....dbaa....',
      '..aaaaaaaa..',
      '.baaaaaaaab.',
      '.akaaaaaaka.',
      '..aawwwwaa..',
      '..wwwwwdww..',
      '...wwwwww...',
      '............',
    ],
  },

  // 51. Strider (Crimson lava-striding cube + wispy silver side-hair + furrowed brow)
  strider: {
    bgClass: 'bg-[#360d0d]',
    borderClass: 'border-[#ef4444]',
    glowColor: 'shadow-[0_0_8px_rgba(239,68,68,0.5)]',
    palette: {
      r: '#b91c1c', // warm crimson head
      d: '#7f1d1d', // crease
      h: '#cbd5e1', // white hair tufts
      e: '#fef08a', // pale eyes
      k: '#270909',
    },
    grid: [
      '............',
      '..rrrrrrrr..',
      '.hhrrrrrrhh.',
      '.h.rdrrdr.h.',
      '..rerrrrer..',
      '.h.rrrrrr.h.',
      '..dddddddd..',
      '..rr....rr..',
      '............',
    ],
  },

  // 52. Nautilus (Cream & coral-orange spiral shell + bright blue marine eyes)
  nautilus: {
    bgClass: 'bg-[#082f3b]',
    borderClass: 'border-[#fde68a]',
    glowColor: 'shadow-[0_0_8px_rgba(253,230,138,0.45)]',
    palette: {
      s: '#f5ecd7', // cream shell
      o: '#ea580c', // warm coral stripe
      d: '#c2410c',
      b: '#38bdf8', // friendly eye
      t: '#fed7aa', // tentacles
      k: '#1e293b',
    },
    grid: [
      '............',
      '..ssosssos..',
      '.ssoosssoos.',
      '.sossddssos.',
      '.sssoooosss.',
      '..ttbkkbtt..',
      '..tttttttt..',
      '..t.t..t.t..',
      '............',
    ],
  },

  // 53. Villager (Iconic unibrow + green emerald eyes + large overhanging nose)
  villager: {
    bgClass: 'bg-[#291b0f]',
    borderClass: 'border-[#a16207]',
    glowColor: 'shadow-[0_0_6px_rgba(34,197,94,0.35)]',
    palette: {
      s: '#c98e6b', // tan skin
      d: '#a87050', // shade
      b: '#3f2314', // unibrow
      g: '#16a34a', // emerald eyes
      w: '#ffffff',
      r: '#78350f', // brown robe collar
    },
    grid: [
      '............',
      '..ssssssss..',
      '..ssssssss..',
      '..sbbbbbbss.',
      '..swgddgws..',
      '..sssdssss..',
      '..rrsddsrr..',
      '..rrsddsrr..',
      '............',
    ],
  },

  // 54. Wandering Trader (Blue & gold embroidered hood + villager nose + emerald trim)
  wandering_trader: {
    bgClass: 'bg-[#101e42]',
    borderClass: 'border-[#3b82f6]',
    glowColor: 'shadow-[0_0_8px_rgba(250,204,21,0.45)]',
    palette: {
      h: '#1d4ed8', // royal blue hood
      y: '#facc15', // gold trim
      s: '#c98e6b', // skin
      d: '#a87050',
      b: '#3f2314',
      g: '#22c55e',
      w: '#ffffff',
    },
    grid: [
      '..hhhhhhhh..',
      '.hyyyyyyyyh.',
      '.hssssssssh.',
      '.hsbbbbbbsh.',
      '.hswgddgwsh.',
      '.hsssdssssh.',
      '..hhsddshh..',
      '..yhhhhhhy..',
      '............',
    ],
  },

  // 55. Sniffer (Rust-red furry brow + mossy green back + giant yellow-tan nostrils)
  sniffer: {
    bgClass: 'bg-[#2e1010]',
    borderClass: 'border-[#22c55e]',
    glowColor: 'shadow-[0_0_8px_rgba(34,197,94,0.45)]',
    palette: {
      r: '#b91c1c', // crimson red head
      g: '#15803d', // mossy shell
      y: '#eab308', // giant flat snout
      n: '#a16207', // nostrils
      e: '#fde047',
      k: '#1c1917',
    },
    grid: [
      '...gggggg...',
      '..ggrrrrgg..',
      '.errrrrrrre.',
      '.rrkrrrrkrr.',
      '..ryyyyyyr..',
      '..ynnyynny..',
      '..yyyyyyyy..',
      '...rrrrrr...',
      '............',
    ],
  },

  // 56. Armadillo (Warm terracotta-brown plated shell + floppy ears + tiny dark eyes)
  armadillo: {
    bgClass: 'bg-[#2b1a14]',
    borderClass: 'border-[#c28e79]',
    glowColor: 'shadow-[0_0_6px_rgba(194,142,121,0.4)]',
    palette: {
      a: '#a87664', // clay-pink shell
      b: '#785042', // plate band
      l: '#d6a492', // snout highlight
      k: '#1c1917', // eyes
      s: '#57362b',
    },
    grid: [
      '............',
      '..s.bbbb.s..',
      '.ssaaaaaass.',
      '..abbbbbba..',
      '..akllllka..',
      '..alllllla..',
      '..bbbbbbbb..',
      '...ssssss...',
      '............',
    ],
  },

  // 57. End Crystal (Floating magenta diamond core inside translucent glass/bedrock ring)
  end_crystal: {
    bgClass: 'bg-[#2b0926]',
    borderClass: 'border-[#e879f9]',
    glowColor: 'shadow-[0_0_12px_rgba(232,121,249,0.65)]',
    palette: {
      w: '#fae8ff', // glass highlight
      p: '#e879f9', // glowing magenta
      m: '#c026d3', // crystal core
      k: '#3b0764', // outer frame
      b: '#52525b', // bedrock base
    },
    grid: [
      '.....ww.....',
      '....wppw....',
      '...wpmmpw...',
      '..wpmwwmpw..',
      '..wpmmmmpw..',
      '...wpmmpw...',
      '....kppk....',
      '..bbbbbbbb..',
      '............',
    ],
  },

  // 58. Primed TNT (Flashing red dynamite block + crisp white TNT label band)
  primed_tnt: {
    bgClass: 'bg-[#3b0b0b]',
    borderClass: 'border-[#ef4444]',
    glowColor: 'shadow-[0_0_12px_rgba(239,68,68,0.65)]',
    palette: {
      r: '#dc2626', // red TNT
      d: '#991b1b', // plank seam
      w: '#f8fafc', // white label
      k: '#09090b', // TNT lettering
      y: '#fde047', // sparking fuse
    },
    grid: [
      '.....yy.....',
      '..rdrddrdr..',
      '..rrrrrrrr..',
      '..wwwwwwww..',
      '..wkkwkwwk..',
      '..wwwwwwww..',
      '..rdrddrdr..',
      '..rrrrrrrr..',
      '............',
    ],
  },

  // 59. Armor Stand (Oak wooden cross frame + helmet head peg + smooth stone slab base)
  armor_stand: {
    bgClass: 'bg-[#26231f]',
    borderClass: 'border-[#d97706]',
    glowColor: 'shadow-[0_0_6px_rgba(217,119,6,0.4)]',
    palette: {
      w: '#d97706', // oak wood beam
      d: '#92400e', // wood shadow
      s: '#9ca3af', // smooth stone slab
      g: '#6b7280',
    },
    grid: [
      '.....ww.....',
      '.....wd.....',
      '..wwwwwwww..',
      '..dd.ww.dd..',
      '.....wd.....',
      '....wwww....',
      '....w..d....',
      '..ssssssss..',
      '..gggggggg..',
    ],
  },

  // 60. Boat with Chest (Oak boat hull + latched cargo chest inside)
  boat_chest: {
    bgClass: 'bg-[#102b3b]',
    borderClass: 'border-[#ca8a04]',
    glowColor: 'shadow-[0_0_8px_rgba(56,189,248,0.35)]',
    palette: {
      c: '#ca8a04', // chest wood
      l: '#e2e8f0', // silver chest latch
      d: '#854d0e', // chest seam
      o: '#b45309', // oak hull
      k: '#78350f', // hull shadow
      w: '#38bdf8', // water ripple
    },
    grid: [
      '....cccc....',
      '....cllc....',
      '....dddd....',
      '..oooooooo..',
      '.okkkkkkkko.',
      '.oooooooooo.',
      '..kkkkkkkk..',
      '.wwwwwwwwww.',
      '............',
    ],
  },

  // 61. Experience Orb (Pulsing lime-green & bright gold glowing energy sphere)
  experience_orb: {
    bgClass: 'bg-[#142e09]',
    borderClass: 'border-[#a3e635]',
    glowColor: 'shadow-[0_0_12px_rgba(163,230,53,0.7)]',
    palette: {
      w: '#fef9c3', // white-gold core
      y: '#fde047', // yellow highlight
      l: '#a3e635', // bright lime
      g: '#65a30d', // rich green
      d: '#3f6212', // outer aura
    },
    grid: [
      '............',
      '....dddd....',
      '...dggggd...',
      '..dglllygd..',
      '..dgwyyllg..',
      '..dglllygd..',
      '...dggggd...',
      '....dddd....',
      '............',
    ],
  },
};

export const MobPixelAvatar: React.FC<MobPixelAvatarProps> = ({ type, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  }[size];

  const sprite = MOB_SPRITES[type];

  if (!sprite) {
    return (
      <div className={`${sizeClasses} rounded-xs bg-stone-800 border-2 border-stone-600 flex items-center justify-center text-white font-minecraft text-xs select-none`}>
        👾
      </div>
    );
  }

  const rows = sprite.grid.length;
  const cols = sprite.grid[0]?.length || 10;

  return (
    <div
      className={`${sizeClasses} pixelated relative rounded-xs ${sprite.bgClass || 'bg-stone-900'} border-2 ${sprite.borderClass || 'border-stone-700'} ${sprite.glowColor || ''} flex items-center justify-center p-0.5 overflow-hidden select-none`}
    >
      <svg
        viewBox={`0 0 ${cols} ${rows}`}
        className="w-full h-full pixelated"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {sprite.grid.map((rowStr, y) =>
          rowStr.split('').map((ch, x) => {
            if (ch === '.' || !sprite.palette[ch]) return null;
            return (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={1}
                height={1}
                fill={sprite.palette[ch]}
              />
            );
          })
        )}
      </svg>
    </div>
  );
};
