import PokemonCard from '@/components/PokemonCard'
import { getPokemonList } from '@/lib/pokeapi'

export default async function Home() {
  const pokemons = await getPokemonList(100)

  return (
    <main>
      <h1>Pokedex</h1>
      <div className="pokemon-list">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </main>
  )
}