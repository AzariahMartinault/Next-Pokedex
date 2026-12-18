'use client'

export default function Error() {
  return (
    <div>
      <p>Impossible de charger les Pokémon.</p>
      <button onClick={() => window.location.reload()}>Réessayer</button>
    </div>
  )
}