// Las insignias de rango de la app (medallón con alas: el metal y la gema de cada rango). Son
// imágenes en public/ranks, una por rango, generadas de las mismas formas que pinta la app
// (fitness-app/apps/mobile/src/lib/rankGems.ts, vía apps/coach-landing/src/components/
// rankGemShapes.ts): no se dibujan ni se editan acá. Van como archivo y no en el código porque
// cada una pesa ~15 KB y esta sección corre en el navegador.
export const RANK_TIERS = [
  { id: 'hierro', name: { es: 'Hierro', en: 'Iron' } },
  { id: 'bronce', name: { es: 'Bronce', en: 'Bronze' } },
  { id: 'plata', name: { es: 'Plata', en: 'Silver' } },
  { id: 'oro', name: { es: 'Oro', en: 'Gold' } },
  { id: 'esmeralda', name: { es: 'Esmeralda', en: 'Emerald' } },
  { id: 'diamante', name: { es: 'Diamante', en: 'Diamond' } },
  { id: 'platino', name: { es: 'Platino', en: 'Platinum' } },
  { id: 'campeon', name: { es: 'Campeón', en: 'Champion' } },
  { id: 'elite', name: { es: 'Repp Elite', en: 'Repp Elite' } },
]

export function RankGem({ tier, lang, size = 34 }) {
  return (
    <img
      src={`/ranks/${tier.id}.svg`}
      alt={tier.name[lang]}
      title={tier.name[lang]}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
    />
  )
}
