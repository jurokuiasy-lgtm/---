/**
 * In-browser product search: SKU, word forms, typos and Cyrillic ↔ Latin spelling.
 * Good for the mock catalog; Meilisearch replaces it once there is an API.
 */
import type { Category, Product } from "./mock/catalog";

const TRANSLIT: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ж: "zh", з: "z", и: "i", й: "i", к: "k", л: "l", м: "m",
  н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "c", ч: "ch", ш: "sh", щ: "sh",
  ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya", ө: "o", ү: "u", ң: "n",
};

const ENDINGS = /(ами|ями|ого|его|ому|ему|ыми|ими|ов|ев|ей|ой|ий|ый|ая|яя|ое|ее|ые|ие|ую|юю|ах|ях|ам|ям|ом|ем|а|я|о|е|ы|и|у|ю|ь|й)$/;

/** One comparable form for a word: no ending, Latin letters, single consonants. */
function canonical(word: string): string {
  const stem = word.length >= 5 ? word.replace(ENDINGS, "") : word;
  return [...stem]
    .map((ch) => TRANSLIT[ch] ?? ch)
    .join("")
    .replace(/yo/g, "e")
    .replace(/ey|ej/g, "ei")
    .replace(/([a-z])\1/g, "$1");
}

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/[×*]/g, " ")
    .split(/[^\p{L}\p{N}.]+/u)
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter(Boolean);
}

/** Edit distance with an early exit; a swap of two neighbours counts as one mistake. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], prev2[j - 2] + 1);
    }
    if (Math.min(...row) > max) return max + 1;
    prev2 = prev;
    prev = row;
  }
  return prev[b.length];
}

/** 0 — no match, higher — better. */
function wordScore(query: string, target: string): number {
  if (query === target) return 10;
  if (target.startsWith(query)) return 7;
  if (/\d/.test(query)) return 0; // sizes, RAL codes and SKUs must not match "almost"
  if (query.length >= 4 && target.includes(query)) return 5;
  const max = query.length >= 8 ? 2 : query.length >= 4 ? 1 : 0;
  if (!max) return 0;
  if (distance(query, target, max) <= max) return 3;
  // a typo in a word that is still being typed
  if (query.length >= 5 && target.length > query.length && distance(query, target.slice(0, query.length), 1) <= 1) return 2;
  return 0;
}

const STOP = new Set(["и", "в", "на", "для", "с", "по", "из", "от", "до", "под", "мм", "м"]);

export function searchProducts(products: Product[], categories: Category[], query: string): Product[] {
  const tokens = words(query).filter((w) => !STOP.has(w));
  if (!tokens.length) return [];
  const sku = query.replace(/\D/g, "");
  const exact = /^[\d\s-]+$/.test(query.trim()) ? products.filter((p) => p.sku.replace(/\D/g, "") === sku) : [];
  if (exact.length) return exact;
  const canon = tokens.map(canonical);

  return products
    .map((p) => {
      const cat = categories.find((c) => c.slug === p.category);
      const parent = categories.find((c) => c.slug === cat?.parent);
      const title = words(p.title).map(canonical);
      const extra = words([p.brand, p.kind, p.size, p.option?.values.join(" "), p.series, p.coating, cat?.title, parent?.title, p.sku].filter(Boolean).join(" ")).map(canonical);
      let score = 0;
      for (const q of canon) {
        const best = Math.max(0, ...title.map((t) => wordScore(q, t) * 1.5), ...extra.map((t) => wordScore(q, t)));
        if (!best) return { p, score: 0 }; // every word of the query has to match
        score += best;
      }
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || (b.p.reviews ?? 0) - (a.p.reviews ?? 0))
    .map((r) => r.p);
}
