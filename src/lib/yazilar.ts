import { getCollection, type CollectionEntry } from 'astro:content';
import { KATEGORILER } from '../consts.mjs';

export type Yazi = CollectionEntry<'yazilar'>;
export type Konu = keyof typeof KATEGORILER;

/** Bir liste sayfasındaki yazı sayısı. 3 sütunda 4 tam satır eder. */
export const SAYFA_BOYU = 12;

/** Yayındaki yazılar, en yeni başta. Aynı gün çıkanlar adrese göre sıralanır ki sıra derlemeden derlemeye değişmesin. */
export async function yayindakiYazilar(): Promise<Yazi[]> {
  return (await getCollection('yazilar', ({ data }) => !data.taslak)).sort(
    (a, b) => b.data.yayinTarihi.valueOf() - a.data.yayinTarihi.valueOf() || a.id.localeCompare(b.id)
  );
}

/** Yalnızca yazısı olan konular; ilk yazı çıkınca konu kendiliğinden görünür. */
export function doluKonular(yazilar: Yazi[]) {
  return (Object.keys(KATEGORILER) as Konu[])
    .map((anahtar) => ({
      anahtar,
      ad: KATEGORILER[anahtar].ad,
      sayi: yazilar.filter((y) => y.data.kategori === anahtar).length,
    }))
    .filter((k) => k.sayi > 0);
}

export const sayfaSayisi = (n: number) => Math.max(1, Math.ceil(n / SAYFA_BOYU));
