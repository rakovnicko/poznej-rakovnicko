// Cesta z libovolného bodu (z polohy návštěvníka) k místům okruhu. Počítá se přímo v telefonu,
// poloha se nikam neposílá a funguje to i bez signálu.
// Data: data/sit-pesky.json a data/sit-kolo.json (skripty/sit.py):
// {cena: přirážky podle druhu cesty, uzly: zakódované křižovatky, hrany: [a, b, metry, druh, …], tvary: mezilehlé body}.
import { dekoduj, usek } from "./planovac.js";

const KX = 71440, KY = 111230; // metry na stupeň délky a šířky kolem 50,1° s. š.
const vzdal = (p, q) => Math.hypot((p[0] - q[0]) * KX, (p[1] - q[1]) * KY);

export function rozbalSit({ cena, uzly, hrany, tvary }) {
  const body = dekoduj(uzly);
  const sousedi = body.map(() => []);
  const seznam = tvary.map((tvar, i) => {
    const [a, b, metry, druh] = hrany.slice(i * 4, i * 4 + 4);
    const cara = [body[a], ...dekoduj(tvar, body[a]), body[b]];
    const h = { a, b, metry, naklady: metry * cena[druh], cara };
    sousedi[a].push(h);
    sousedi[b].push(h);
    return h;
  });
  return { body, sousedi, hrany: seznam };
}

// Nejbližší bod na síti: hrana, podíl její délky a jak daleko od ní bod leží.
export function prichyt(sit, bod) {
  let nej = { mimo: Infinity };
  for (const h of sit.hrany) {
    for (let i = 1; i < h.cara.length; i++) {
      const p = h.cara[i - 1], q = h.cara[i];
      const dx = (q[0] - p[0]) * KX, dy = (q[1] - p[1]) * KY;
      const bx = (bod[0] - p[0]) * KX, by = (bod[1] - p[1]) * KY;
      const u = Math.max(0, Math.min(1, (bx * dx + by * dy) / (dx * dx + dy * dy || 1)));
      const mimo = Math.hypot(bx - u * dx, by - u * dy);
      if (mimo < nej.mimo) nej = { mimo, h, i, na: [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u] };
    }
  }
  if (!nej.h) return null;
  const { h, i, na } = nej;
  const pred = [...h.cara.slice(0, i), na], za = [na, ...h.cara.slice(i)];
  const delka = (c) => c.reduce((s, p, k) => (k ? s + vzdal(c[k - 1], p) : 0), 0);
  const podil = delka(pred) / (delka(h.cara) || 1);
  return { h, na, mimo: nej.mimo, podil, pred, za };
}

// Dijkstra s haldou z obou konců hrany, na které návštěvník stojí.
function rozeslat(sit, od) {
  const naklady = new Float64Array(sit.body.length).fill(Infinity);
  const metry = new Float64Array(sit.body.length);
  const odkud = new Array(sit.body.length).fill(null);
  const halda = [];
  const vloz = (n, u) => {
    let i = halda.push([n, u]) - 1;
    while (i > 0) {
      const r = (i - 1) >> 1;
      if (halda[r][0] <= halda[i][0]) break;
      [halda[r], halda[i]] = [halda[i], halda[r]];
      i = r;
    }
  };
  const vyjmi = () => {
    const vrch = halda[0], posledni = halda.pop();
    if (halda.length) {
      halda[0] = posledni;
      for (let i = 0; ;) {
        let m = i;
        for (const d of [2 * i + 1, 2 * i + 2]) if (d < halda.length && halda[d][0] < halda[m][0]) m = d;
        if (m === i) break;
        [halda[m], halda[i]] = [halda[i], halda[m]];
        i = m;
      }
    }
    return vrch;
  };
  for (const [u, dil] of [[od.h.a, od.podil], [od.h.b, 1 - od.podil]]) {
    if (od.h.naklady * dil < naklady[u]) {
      naklady[u] = od.h.naklady * dil;
      metry[u] = od.h.metry * dil;
      vloz(naklady[u], u);
    }
  }
  while (halda.length) {
    const [n, u] = vyjmi();
    if (n > naklady[u]) continue;
    for (const h of sit.sousedi[u]) {
      const v = h.a === u ? h.b : h.a;
      if (n + h.naklady < naklady[v]) {
        naklady[v] = n + h.naklady;
        metry[v] = metry[u] + h.metry;
        odkud[v] = h;
        vloz(naklady[v], v);
      }
    }
  }
  return { naklady, metry, odkud };
}

/**
 * Vzdálenosti a čáry z bodu ke všem uzlům tabulky tras (uzel 0, infocentrum, se přeskočí).
 * @returns {{mimo:number, metry:number[], cara:(i:number)=>number[][]}}
 */
export function cestyOd(sit, bod, trasy) {
  const od = prichyt(sit, bod);
  const { naklady, metry, odkud } = rozeslat(sit, od);
  const cile = trasy.uzly.map((_, i) => {
    if (i === 0) return null;
    // Tabulka tras začíná úsek přesně tam, kde se k místu přijíždí nebo přichází.
    const misto = usek(trasy.g, i, i === 1 ? 2 : 1)[0];
    const c = prichyt(sit, misto);
    const { h, podil } = c;
    const moznosti = [
      { konec: h.a, n: naklady[h.a] + h.naklady * podil, m: metry[h.a] + h.metry * podil },
      { konec: h.b, n: naklady[h.b] + h.naklady * (1 - podil), m: metry[h.b] + h.metry * (1 - podil) },
    ];
    if (h === od.h) {
      const d = Math.abs(podil - od.podil);
      moznosti.push({ konec: null, n: h.naklady * d, m: h.metry * d });
    }
    return { c, misto, ...moznosti.reduce((x, y) => (y.n < x.n ? y : x)) };
  });

  function cara(i) {
    const { c, konec, misto } = cile[i];
    if (konec == null) {
      const [od1, do1] = [od, c].map((x) => x.podil);
      const mezi = od.h.cara.filter((p) => od.pred.includes(p) !== c.pred.includes(p));
      return [bod, od.na, ...(od1 <= do1 ? mezi : mezi.reverse()), c.na, misto];
    }
    const useky = [];
    let u = konec;
    for (let h = odkud[u]; h; h = odkud[u]) {
      useky.unshift(h.b === u ? h.cara : [...h.cara].reverse());
      u = h.a === u ? h.b : h.a;
    }
    const zacatek = u === od.h.a && !(u === od.h.b && od.podil > 0.5) ? [...od.pred].reverse() : od.za;
    const zaver = konec === c.h.a && !(konec === c.h.b && c.podil > 0.5) ? c.pred : [...c.za].reverse();
    return [bod, ...zacatek, ...useky.flatMap((x) => x.slice(1)), ...zaver.slice(1), misto];
  }

  return { mimo: od.mimo, metry: cile.map((c) => (c ? od.mimo + c.m : 0)), cara };
}

// Tabulka tras se startem v poloze návštěvníka: stejný tvar jako data tras, jen uzel 0 je jinde.
export function trasyOdPolohy(sit, bod, trasy) {
  const { mimo, metry, cara } = cestyOd(sit, bod, trasy);
  const d = trasy.d.map((radek, i) => (i === 0 ? metry : [metry[i], ...radek.slice(1)]));
  const hotove = new Map();
  const uzavrene = (a, b) => {
    const cil = a || b;
    if (!hotove.has(cil)) hotove.set(cil, cara(cil));
    const body = hotove.get(cil);
    return a === 0 ? body : [...body].reverse();
  };
  return { uzly: trasy.uzly, d, mimo, usek: (a, b) => (a === 0 || b === 0 ? uzavrene(a, b) : usek(trasy.g, a, b)) };
}
