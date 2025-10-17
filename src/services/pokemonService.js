import api from "../lib/axios";


export async function getPokemon(name) {
  try {
    const response = await api.get(`/pokemon/${name.toLowerCase()}`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener el Pokémon:", error);
    return null;
  }
}
