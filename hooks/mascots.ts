// The mascots `mascot = ...` in [settings] can name, and the pixel art of all but Clawd
// (Clawd is drawn from block characters in sprite.tsx).

export const MASCOTS = ['clawd', 'violet', 'violet2', 'kafe'] as const
export type Mascot = (typeof MASCOTS)[number]

// Room each one takes, in character cells
export const SIZE: Record<Mascot, { columns: number; rows: number }> = {
  clawd: { columns: 9, rows: 3 },
  violet: { columns: 16, rows: 11 },
  violet2: { columns: 16, rows: 11 },
  kafe: { columns: 16, rows: 11 },
}

export type Look = 'open' | 'blink' | 'sleep' | 'left' | 'right' | 'happy' | 'sad'
export type Pose = 'bash' | 'write' | 'read' | 'search'
// Pixel rows drawn over the base picture, by row number
type Patch = Record<number, string>

// Pixel art: one letter per pixel, '.' is see-through. A 2x2 block of pixels makes one
// character, so a pixel is twice as tall as it is wide, and a block holds at most two
// letters ('.' counts as one).
export type Art = {
  colors: Record<string, string>
  base: string[] // standing, eyes open
  looks: Record<Look, Patch>
  step: Patch // the other half of the fidget while Claude works
  poses: Record<Pose, Patch[]> // frames, shown in turn
  frameTicks: Record<Pose, number> // how many 125 ms ticks each frame lasts
}

// Short navy-violet hair with a messy bun, green eyes, black choker, white sleeveless
// shirt with a black ribbon, black shorts and over-the-knee socks, loafers
const violet: Art = {
  colors: {
    H: '#4A4272', h: '#352D55', L: '#6A619A', E: '#2A2140', // hair, its shadow and light; lashes
    S: '#FFE6DA', s: '#EFC9BC', B: '#F7AFAF', M: '#C9696B', // skin, shadow, blush, mouth
    g: '#3DB87C', V: '#FFFFFF', // eyes and their whites
    W: '#F6F4FB', w: '#D5D2DF', // shirt, its shadow
    // Blacks lighter than real ones, or they vanish on a dark terminal
    K: '#4A4A56', N: '#33334A', O: '#6B5A50', // choker, ribbon and shorts; socks; loafers
    D: '#8A8A94', P: '#C9C9D1', C: '#D97757', // props: keyboard and covers, paper, pen
  },
  base: [
    '.........HHHHHHHHHH.............',
    '......HHHHLLLLHHHHHHHH..........',
    '....HHLLLLLLHHHHHHHHHHHH........',
    '...HHLLLLHHHHHHHHHHHHHHHH.......',
    '..HHHHHHHHHHHHHHHSSSHHHHHH......',
    '..HHHHEEEEHHHHHSSSEEEEHHHHhhHH..',
    '..HHHSVVggSSHHSSSSVVggSHHHhhLLHH',
    '..HHSSggggSSSSSSSSggggSSHHhhHHHH',
    '..HHBBBBSSSMSSSSMSSSBBBBHHhhHHH.',
    '..HHHHSSSSSSMMMMSSSSSSHHHH..HH..',
    '...HHH....WWKKKKWW....HHH.....H.',
    '....HH..WWWWSSSSWWWW............',
    '......SSWWWWKKKKWWWWSS..........',
    '......SSWWWWKWWKWWWWSS..........',
    '......SSwwWWWWWWWWwwSS..........',
    '......ssKKKKKKKKKKKKss..........',
    '........SKKKKKKKKKKS............',
    '........SSSS....SSSS............',
    '........NNNN....NNNN............',
    '........NNNN....NNNN............',
    '........NNNN....NNNN............',
    '.......OOOOO....OOOOO...........',
  ],
  looks: {
    open: {},
    blink: {
      5: '..HHHHHHHHHHHHHSSSSSSSHHHHhhHH..',
      6: '..HHHSSSSSSSHHSSSSSSSSSHHHhhLLHH',
      7: '..HHSSEEEESSSSSSSSEEEESSHHhhHHHH',
    },
    sleep: {
      5: '..HHHHHHHHHHHHHSSSSSSSHHHHhhHH..',
      6: '..HHHSSSSSSSHHSSSSSSSSSHHHhhLLHH',
      7: '..HHSSEEEESSSSSSSSEEEESSHHhhHHHH',
      8: '..HHBBBBSSSSSSSSSSSSBBBBHHhhHHH.',
      9: '..HHHHSSSSSSSMMSSSSSSSHHHH..HH..',
    },
    left: {
      6: '..HHHSggVVSSHHSSSSggVVSHHHhhLLHH',
      7: '..HHSSggVVSSSSSSSSggVVSSHHhhHHHH',
    },
    right: {
      7: '..HHSSVVggSSSSSSSSVVggSSHHhhHHHH',
    },
    happy: {
      5: '..HHHHHHHHHHHHHSSSSSSSHHHHhhHH..',
      6: '..HHHSSEESSSHHSSSSSEESSHHHhhLLHH',
      7: '..HHSSESSESSSSSSSSESSESSHHhhHHHH',
      8: '..HHBBBBSSSSMMMMSSSSBBBBHHhhHHH.',
      9: '..HHHHSSSSSSSMMSSSSSSSHHHH..HH..',
      10: '..SSHH....WWKKKKWW....HHSS....H.',
      11: '....SS..WWWWSSSSWWWW..SS........',
      13: '........WWWWKWWKWWWW............',
      14: '........wwWWWWWWWWww............',
      15: '........KKKKKKKKKKKK............',
    },
    sad: {
      5: '..HHHHHHEEHHHHHSSSEESSHHHHhhHH..',
      6: '..HHHSEEggSSHHSSSSggEESHHHhhLLHH',
      8: '..HHBBBBSSSSSSSSSSSSBBBBHHhhHHH.',
      9: '..HHHHSSSSSSSMMSSSSSSSHHHH..HH..',
    },
  },
  step: {
    19: '........NNNN....OOOOO...........',
    20: '........NNNN....................',
    21: '.......OOOOO....................',
  },
  poses: {
    // hands hit a keyboard in turn
    bash: [{
      13: '......SSWWWWKWWKSSWWSS..........',
      14: '......SSwwSSWWWWWWwwSS..........',
      15: '....DDDDDDDDDDDDDDDDDDDD........',
    }, {
      13: '......SSWWSSKWWKWWWWSS..........',
      14: '......SSwwWWWWWWSSwwSS..........',
      15: '....DDDDDDDDDDDDDDDDDDDD........',
    }],
    // a pen moves over a sheet of paper
    write: [{
      13: '......SSWWWWKWWKWWCCSS..........',
      14: '......SSwwWWWWWWCCSSSS..........',
      15: '......PPPPPPPPPPPPPPPP..........',
    }, {
      13: '......SSWWWWKWWKCCWWSS..........',
      14: '......SSwwWWWWCCSSSSSS..........',
      15: '......PPPPPPPPPPPPPPPP..........',
    }],
    // eyes lowered, sweeping along the lines of an open book
    read: [{
      5: '..HHHHHHHHHHHHHSSSSSSSHHHHhhHH..',
      6: '..HHHSEEEESSHHSSSSEEEESHHHhhLLHH',
      7: '..HHSSggVVSSSSSSSSggVVSSHHhhHHHH',
      13: '......DDPPPPDDDDPPPPDD..........',
      14: '......DDPPPPDDDDPPPPDD..........',
    }, {
      5: '..HHHHHHHHHHHHHSSSSSSSHHHHhhHH..',
      6: '..HHHSEEEESSHHSSSSEEEESHHHhhLLHH',
      13: '......DDPPPPDDDDPPPPDD..........',
      14: '......DDPPPPDDDDPPPPDD..........',
    }, {
      5: '..HHHHHHHHHHHHHSSSSSSSHHHHhhHH..',
      6: '..HHHSEEEESSHHSSSSEEEESHHHhhLLHH',
      7: '..HHSSVVggSSSSSSSSVVggSSHHhhHHHH',
      13: '......DDPPPPDDDDPPPPDD..........',
      14: '......DDPPPPDDDDPPPPDD..........',
    }, {
      5: '..HHHHHHHHHHHHHSSSSSSSHHHHhhHH..',
      6: '..HHHSEEEESSHHSSSSEEEESHHHhhLLHH',
      7: '..HHSSVVggSSSSSSSSVVggSSHHhhHHHH',
      13: '......DDPPPPDDDDPPPPDD..........',
      14: '......DDPPPPDDDDPPPPDD..........',
    }],
    // eyes wide open, looking left and right
    search: [{
      4: '..HHHHEEEEHHHHHHHSEEEEHHHH......',
      5: '..HHHHggVVHHHHHSSSggVVHHHHhhHH..',
      6: '..HHHSggVVSSHHSSSSggVVSHHHhhLLHH',
      7: '..HHSSggVVSSSSSSSSggVVSSHHhhHHHH',
    }, {
      4: '..HHHHEEEEHHHHHHHSEEEEHHHH......',
      5: '..HHHHVVggHHHHHSSSVVggHHHHhhHH..',
      7: '..HHSSVVggSSSSSSSSVVggSSHHhhHHHH',
    }],
  },
  frameTicks: { bash: 2, write: 1, read: 1, search: 2 },
}

// The second style: a dark outline, light specks in the hair, heavy lashes and a smirk
const COLORS_2 = {
  X: '#1F1633', H: '#4E3D80', h: '#33265C', L: '#8F7AD0', // outline and lashes; hair, its shadow and specks
  S: '#FFDCC8', s: '#EDB59E', B: '#F79F9F', M: '#A8475A', // skin, shadow, blush, mouth
  p: '#1F7A4D', g: '#4FD07F', V: '#FFFFFF', // eyes, dark and light; their whites, also sneakers
  W: '#F6F4FB', w: '#C9C5DA', K: '#44444F', N: '#33334A', O: '#5C5F7A', // shirt, shadow; choker, ribbon and shorts; socks; shoes
  Q: '#57505C', A: '#D0AE86', a: '#B08D66', J: '#3F5E94', // sleeves, apron, its pocket, jeans
  D: '#8A8A94', P: '#C9C9D1', C: '#D97757', // props: keyboard and covers, paper, pen
}

// White sleeveless shirt, black ribbon and shorts
const violet2: Art = {
  colors: COLORS_2,
  base: [
    '........XXXXXXXXXXXXXX..........',
    '......XXHHHHHHHHHHHHHHXX........',
    '....XXHHLLHHHHLLHHHHLLHHXX......',
    '..XXHHLLHHHHLLHHLLHHHHLLHHXX....',
    '..XHHHHHHHHHHHHHHHHHHHHHHHHX....',
    '..XHHHHHHHHHHHHHHHHHHHHHHHHX....',
    '..XHHHHHHHSSSHHHHSSSHHHHHHHX....',
    '..XHHHXXXXXXSSHHSSXXXXXXHHHXXX..',
    '..XHHXSXVVppSSSHSSVVppXSXHHhLLHX',
    '..XHHXSSggggSSSSSSggggSSXHHhHHHX',
    '..XHHXBBSSSSSSSSSSMSSSBBXHHhHHXX',
    '..XHHXSSSSSSSSMMMMSSSSSSXHHhXX..',
    '..XXHHHHSSSSSSSSSSSSSSHHHHXX....',
    '....XXXX..WWKKKKKKWW..XXXX......',
    '......SSWWWWSSSSSSWWWWSS........',
    '....SSSSWWWWKKKKKKWWWWSSSS......',
    '....SS..wwWWWKWWKWWWww..SS......',
    '....ss..KKKKKKKKKKKKKK..ss......',
    '........KKKKKKKKKKKKKK..........',
    '........SSSSSS..SSSSSS..........',
    '........NNNNNN..NNNNNN..........',
    '.......OOOOOOO..OOOOOOO.........',
  ],
  looks: {
    open: {},
    blink: {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXSSSSSSSSSHSSSSSSSSXHHhLLHX',
      9: '..XHHXSXXXXXSSSSSSXXXXXSXHHhHHHX',
    },
    sleep: {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXSSSSSSSSSHSSSSSSSSXHHhLLHX',
      9: '..XHHXSXXXXXSSSSSSXXXXXSXHHhHHHX',
      10: '..XHHXBBSSSSSSSSSSSSSSBBXHHhHHXX',
      11: '..XHHXSSSSSSSSMMSSSSSSSSXHHhXX..',
    },
    left: {
      8: '..XHHXSXppVVSSSHSSppVVXSXHHhLLHX',
      9: '..XHHXSSggVVSSSSSSggVVSSXHHhHHHX',
    },
    right: {
      9: '..XHHXSSVVggSSSSSSVVggSSXHHhHHHX',
    },
    happy: {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXSSSXXSSSSHSSSXXSSSXHHhLLHX',
      9: '..XHHXSSXSSXSSSSSSXSSXSSXHHhHHHX',
      10: '..XHHXBBSSSSMMMMMMSSSSBBXHHhHHXX',
      11: '..XHHXSSSSSSSMMMMSSSSSSSXHHhXX..',
      13: '..SSSSXX..WWKKKKKKWW..XXSSSS....',
      15: '........WWWWKKKKKKWWWW..........',
      16: '........wwWWWKWWKWWWww..........',
      17: '........KKKKKKKKKKKKKK..........',
    },
    sad: {
      7: '..XHHHSSSSXXSSHHSSXXSSSSHHHXXX..',
      8: '..XHHXXXXXppSSSHSSppXXXXXHHhLLHX',
      10: '..XHHXBBSSSSSMMMMSSSSSBBXHHhHHXX',
      11: '..XHHXSSSSSSMSSSSMSSSSSSXHHhXX..',
    },
  },
  step: {
    20: '........NNNNNN..OOOOOOO.........',
    21: '.......OOOOOOO..................',
  },
  poses: {
    bash: [{
      15: '....SSSSWWWWKKKKKKSSWWSSSS......',
      16: '....SS..wwSSWWWWWWWWww..SS......',
      17: '....DDDDDDDDDDDDDDDDDDDDDD......',
    }, {
      15: '....SSSSWWSSKKKKKKWWWWSSSS......',
      16: '....SS..wwWWWWWWWWSSww..SS......',
      17: '....DDDDDDDDDDDDDDDDDDDDDD......',
    }],
    write: [{
      15: '....SSSSWWWWKKKKKKWWCCSSSS......',
      16: '....SS..wwWWWWWWWWCCSS..SS......',
      17: '....ssPPPPPPPPPPPPPPPPPPss......',
    }, {
      15: '....SSSSWWWWKKKKKKCCWWSSSS......',
      16: '....SS..wwWWWWWWCCSSSS..SS......',
      17: '....ssPPPPPPPPPPPPPPPPPPss......',
    }],
    read: [{
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXXXXXXXSSSHSSXXXXXXXHHhLLHX',
      9: '..XHHXSSggVVSSSSSSggVVSSXHHhHHHX',
      15: '....SSDDPPPPPPDDPPPPPPDDSS......',
      16: '....SSDDPPPPPPDDPPPPPPDDSS......',
    }, {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXXXXXXXSSSHSSXXXXXXXHHhLLHX',
      15: '....SSDDPPPPPPDDPPPPPPDDSS......',
      16: '....SSDDPPPPPPDDPPPPPPDDSS......',
    }, {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXXXXXXXSSSHSSXXXXXXXHHhLLHX',
      9: '..XHHXSSVVggSSSSSSVVggSSXHHhHHHX',
      15: '....SSDDPPPPPPDDPPPPPPDDSS......',
      16: '....SSDDPPPPPPDDPPPPPPDDSS......',
    }, {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXXXXXXXSSSHSSXXXXXXXHHhLLHX',
      9: '..XHHXSSVVggSSSSSSVVggSSXHHhHHHX',
      15: '....SSDDPPPPPPDDPPPPPPDDSS......',
      16: '....SSDDPPPPPPDDPPPPPPDDSS......',
    }],
    search: [{
      6: '..XHHHXXXXXXSHHHHSXXXXXXHHHX....',
      7: '..XHHHSSppVVSSHHSSppVVSSHHHXXX..',
      8: '..XHHXSSppVVSSSHSSppVVSSXHHhLLHX',
      9: '..XHHXSSggVVSSSSSSggVVSSXHHhHHHX',
    }, {
      6: '..XHHHXXXXXXSHHHHSXXXXXXHHHX....',
      7: '..XHHHSSVVppSSHHSSVVppSSHHHXXX..',
      8: '..XHHXSSVVppSSSHSSVVppSSXHHhLLHX',
      9: '..XHHXSSVVggSSSSSSVVggSSXHHhHHHX',
    }],
  },
  frameTicks: { bash: 2, write: 1, read: 1, search: 2 },
}

// The cafe's apron over dark sleeves and jeans
const kafe: Art = {
  colors: COLORS_2,
  base: [
    '........XXXXXXXXXXXXXX..........',
    '......XXHHHHHHHHHHHHHHXX........',
    '....XXHHLLHHHHLLHHHHLLHHXX......',
    '..XXHHLLHHHHLLHHLLHHHHLLHHXX....',
    '..XHHHHHHHHHHHHHHHHHHHHHHHHX....',
    '..XHHHHHHHHHHHHHHHHHHHHHHHHX....',
    '..XHHHHHHHSSSHHHHSSSHHHHHHHX....',
    '..XHHHXXXXXXSSHHSSXXXXXXHHHXXX..',
    '..XHHXSXVVppSSSHSSVVppXSXHHhLLHX',
    '..XHHXSSggggSSSSSSggggSSXHHhHHHX',
    '..XHHXBBSSSSSSSSSSMSSSBBXHHhHHXX',
    '..XHHXSSSSSSSSMMMMSSSSSSXHHhXX..',
    '..XXHHHHSSSSSSSSSSSSSSHHHHXX....',
    '....XXXX....KKKKKK....XXXX......',
    '......QQQQQQSSSSSSQQQQQQ........',
    '....QQQQQQAAAAAAAAAAQQQQQQ......',
    '....QQ..AAAAAAAAAAAAAA..QQ......',
    '....SS..AAAAaaaaaaAAAA..SS......',
    '........aaAAAAAAAAAAaa..........',
    '........JJJJJJ..JJJJJJ..........',
    '........JJJJJJ..JJJJJJ..........',
    '.......VVVVVVV..VVVVVVV.........',
  ],
  looks: {
    open: {},
    blink: {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXSSSSSSSSSHSSSSSSSSXHHhLLHX',
      9: '..XHHXSXXXXXSSSSSSXXXXXSXHHhHHHX',
    },
    sleep: {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXSSSSSSSSSHSSSSSSSSXHHhLLHX',
      9: '..XHHXSXXXXXSSSSSSXXXXXSXHHhHHHX',
      10: '..XHHXBBSSSSSSSSSSSSSSBBXHHhHHXX',
      11: '..XHHXSSSSSSSSMMSSSSSSSSXHHhXX..',
    },
    left: {
      8: '..XHHXSXppVVSSSHSSppVVXSXHHhLLHX',
      9: '..XHHXSSggVVSSSSSSggVVSSXHHhHHHX',
    },
    right: {
      9: '..XHHXSSVVggSSSSSSVVggSSXHHhHHHX',
    },
    happy: {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXSSSXXSSSSHSSSXXSSSXHHhLLHX',
      9: '..XHHXSSXSSXSSSSSSXSSXSSXHHhHHHX',
      10: '..XHHXBBSSSSMMMMMMSSSSBBXHHhHHXX',
      11: '..XHHXSSSSSSSMMMMSSSSSSSXHHhXX..',
      13: '..SSQQXX....KKKKKK....XXQQSS....',
      15: '........QQAAAAAAAAAAQQ..........',
      16: '........AAAAAAAAAAAAAA..........',
      17: '........AAAAaaaaaaAAAA..........',
    },
    sad: {
      7: '..XHHHSSSSXXSSHHSSXXSSSSHHHXXX..',
      8: '..XHHXXXXXppSSSHSSppXXXXXHHhLLHX',
      10: '..XHHXBBSSSSSMMMMSSSSSBBXHHhHHXX',
      11: '..XHHXSSSSSSMSSSSMSSSSSSXHHhXX..',
    },
  },
  step: {
    20: '........JJJJJJ..VVVVVVV.........',
    21: '.......VVVVVVV..................',
  },
  poses: {
    bash: [{
      15: '....QQQQQQAAAAAAAASSQQQQQQ......',
      16: '....QQ..AASSAAAAAAAAAA..QQ......',
      17: '....DDDDDDDDDDDDDDDDDDDDDD......',
    }, {
      15: '....QQQQQQSSAAAAAAAAQQQQQQ......',
      16: '....QQ..AAAAAAAAAASSAA..QQ......',
      17: '....DDDDDDDDDDDDDDDDDDDDDD......',
    }],
    write: [{
      15: '....QQQQQQAAAAAAAAAACCQQQQ......',
      16: '....QQ..AAAAAAAAAACCSS..QQ......',
      17: '....SSPPPPPPPPPPPPPPPPPPSS......',
    }, {
      15: '....QQQQQQAAAAAAAACCQQQQQQ......',
      16: '....QQ..AAAAAAAACCSSSS..QQ......',
      17: '....SSPPPPPPPPPPPPPPPPPPSS......',
    }],
    read: [{
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXXXXXXXSSSHSSXXXXXXXHHhLLHX',
      9: '..XHHXSSggVVSSSSSSggVVSSXHHhHHHX',
      15: '....QQDDPPPPPPDDPPPPPPDDQQ......',
      16: '....QQDDPPPPPPDDPPPPPPDDQQ......',
    }, {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXXXXXXXSSSHSSXXXXXXXHHhLLHX',
      15: '....QQDDPPPPPPDDPPPPPPDDQQ......',
      16: '....QQDDPPPPPPDDPPPPPPDDQQ......',
    }, {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXXXXXXXSSSHSSXXXXXXXHHhLLHX',
      9: '..XHHXSSVVggSSSSSSVVggSSXHHhHHHX',
      15: '....QQDDPPPPPPDDPPPPPPDDQQ......',
      16: '....QQDDPPPPPPDDPPPPPPDDQQ......',
    }, {
      7: '..XHHHSSSSSSSSHHSSSSSSSSHHHXXX..',
      8: '..XHHXXXXXXXSSSHSSXXXXXXXHHhLLHX',
      9: '..XHHXSSVVggSSSSSSVVggSSXHHhHHHX',
      15: '....QQDDPPPPPPDDPPPPPPDDQQ......',
      16: '....QQDDPPPPPPDDPPPPPPDDQQ......',
    }],
    search: [{
      6: '..XHHHXXXXXXSHHHHSXXXXXXHHHX....',
      7: '..XHHHSSppVVSSHHSSppVVSSHHHXXX..',
      8: '..XHHXSSppVVSSSHSSppVVSSXHHhLLHX',
      9: '..XHHXSSggVVSSSSSSggVVSSXHHhHHHX',
    }, {
      6: '..XHHHXXXXXXSHHHHSXXXXXXHHHX....',
      7: '..XHHHSSVVppSSHHSSVVppSSHHHXXX..',
      8: '..XHHXSSVVppSSSHSSVVppSSXHHhLLHX',
      9: '..XHHXSSVVggSSSSSSVVggSSXHHhHHHX',
    }],
  },
  frameTicks: { bash: 2, write: 1, read: 1, search: 2 },
}

export const ART: Record<Exclude<Mascot, 'clawd'>, Art> = { violet, violet2, kafe }

// The pixel rows on screen: the base, then the look, the pose and the legs over it
export function compose(art: Art, look: Look, pose: Pose | null, tick: number, stepping: boolean): string[] {
  const frames = pose ? art.poses[pose] : []
  const frame = pose ? frames[Math.floor(tick / art.frameTicks[pose]) % frames.length]! : {}
  const patch: Patch = { ...art.looks[look], ...frame, ...(stepping ? art.step : {}) }
  return art.base.map((row, y) => patch[y] ?? row)
}

// A 2x2 block of pixels as one character, by which of them are lit: 1 top left,
// 2 top right, 4 bottom left, 8 bottom right
const BLOCKS = ' ▘▝▀▖▌▞▛▗▚▐▜▄▙▟█'

// Two pixel rows as characters; neighbours that look alike are joined. A character has one
// colour and one background, so a 2x2 block can hold two colours, or one and see-through.
export type Run = { text: string; color?: string; backgroundColor?: string }

export function runs(colors: Record<string, string>, top: string, bottom: string): Run[] {
  const out: Run[] = []
  for (let x = 0; x < top.length; x += 2) {
    const px = [top[x]!, top[x + 1]!, bottom[x]!, bottom[x + 1]!]
    const ink = px.find(c => c !== '.')
    const back = px.find(c => c !== ink && c !== '.')
    const lit = px.reduce((n, c, i) => (c === ink && ink !== undefined ? n + 2 ** i : n), 0)
    const cell: Run = { text: BLOCKS[lit]! }
    if (ink !== undefined) cell.color = colors[ink]
    if (back !== undefined) cell.backgroundColor = colors[back]
    const last = out[out.length - 1]
    if (last && last.color === cell.color && last.backgroundColor === cell.backgroundColor) last.text += cell.text
    else out.push(cell)
  }
  return out
}
