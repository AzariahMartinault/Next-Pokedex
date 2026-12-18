const BASE_URL = 'https://pokeapi.co/api/v2'

async function fetchJson(url) {
  const response = await fetch(url, { next: { revalidate: 86400 } })
  if (!response.ok) throw new Error(`Erreur PokeAPI : ${response.status}`)
  return response.json()
}

export async function getPokemonList(limit = 100) {
  const data = await fetchJson(`${BASE_URL}/pokemon?limit=${limit}`)

  return Promise.all(
    data.results.map(async (pokemon) => {
      const details = await fetchJson(pokemon.url)

      return {
        id: details.id,
        name: details.name,
        image: details.sprites.front_default,
      }
    })
  )
}