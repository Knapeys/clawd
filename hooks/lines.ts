// Lines of their own that some mascots say on top of the quotes file, in Turkish only:
// on a system in another language they say just what the file holds.

import type { Lang } from './i18n'
import type { Mascot } from './mascots'

export type Lines = {
  start: string[] // once, when a session starts
  thinking: string[] // when Claude starts on a prompt
  sad: string[] // something went wrong
  happy: string[] // the job is done
  idle: string[]
  rare: string[] // now and then in place of an idle line
}

export const LINE_MAX = 80 // the longest line, in characters
export const RARE_SHARE = 0.05 // how many idle lines are rare ones
export const OWN_SHARE = 0.5 // how many of the others are the mascot's own, not the file's

const girl: Lines = {
  start: [
    'Selam. Bugün de mi buradasın?',
    'Biliyor musun... senin kadar ilginç biriyle ilk kez karşılaşıyorum.',
    'İstersen... sana her şeyi öğretebilirim.',
    'Kahve ister misin? Gerçi burada yapamıyorum ama...',
  ],
  thinking: [
    'Beklemek hep böyle uzun mu sürüyor?',
    'Acele etme, ben buradayım.',
    'Bu arada... bugün hava güzeldi sanki.',
    'Düşün bakalım. Ben biraz etrafa bakınacağım.',
  ],
  sad: [
    'Ah... bu pek hoş olmadı.',
    'Hmm, ters giden bir şey var. Olsun, bakılır.',
    'Yüzünü asma hemen, düzelir.',
    'Gördün mü, küçük bir aksilik sadece.',
  ],
  happy: [
    'BAM!',
    'Bitti mi? Aferin sana.',
    'Fena değildi, gerçekten.',
    'Bunu hak ettin, biraz nefes al istersen.',
  ],
  idle: [
    'Sence köy faresi mi olmak daha iyi, yoksa şehir faresi mi?',
    'Daldın gitti galiba.',
    'Hey... orada mısın?',
    'Çok sessizleşti burası.',
  ],
  rare: [
    'Biliyor musun, aslında ben de ne yaptığımızı tam anlamıyorum.',
    'Ben de... seninle kaçmak isterdim.',
    'Şşşt... bir şey yok, sadece gülümseyesim geldi.',
  ],
}

const LINES: Partial<Record<Mascot, Lines>> = { bomb: girl, kafe: girl }

// The mascot's own lines, or null: it says only what the quotes file holds
export function linesOf(mascot: Mascot, lang: Lang): Lines | null {
  return lang === 'tr' ? LINES[mascot] ?? null : null
}
