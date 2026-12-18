export default function PokemonCard({ pokemon }) {
  return (
    <div className="pokemon-card">
      <p>#{String(pokemon.id).padStart(3, '0')}</p>
      <img src={pokemon.image} alt={pokemon.name} />
      <p>{pokemon.name}</p>
    </div>
  )
}