<template>
  <div class="pokedex-container">
    <div class="header-bar">
      <h1 class="title">PokéGuía</h1>
      <button class="logout-btn" @click="logout">Cerrar sesión</button>
    </div>

    <div class="pokedex-layout">
     
      <div class="pokemon-list">
        <input
          v-model="pokemonName"
          placeholder="Buscar Pokémon..."
          @keyup.enter="fetchPokemon"
          class="search-input"
        />
        <button @click="fetchPokemon" class="search-btn">Buscar</button>

       
        <div class="generation-selector">
          <label>Filtrar por generación:</label>
          <select v-model="selectedGeneration" @change="fetchGeneration">
            <option value="1">Generación 1 (Kanto)</option>
            <option value="2">Generación 2 (Johto)</option>
            <option value="3">Generación 3 (Hoenn)</option>
            <option value="4">Generación 4 (Sinnoh)</option>
            <option value="5">Generación 5 (Unova)</option>
            <option value="6">Generación 6 (Kalos)</option>
            <option value="7">Generación 7 (Alola)</option>
            <option value="8">Generación 8 (Galar)</option>
            <option value="9">Generación 9 (Paldea)</option>
          </select>
        </div>

        <div class="list-scroll">
          <div
            v-for="poke in pokemonList"
            :key="poke.name"
            class="pokemon-item"
            @click="loadPokemon(poke.name)"
            :class="{ active: poke.name === pokemon?.name }"
          >
            <img :src="poke.image" :alt="poke.name" />
            <p>{{ poke.name }}</p>
          </div>
        </div>
      </div>

     
      <div class="pokemon-details" v-if="pokemon">
        <h2 class="pokemon-name">{{ pokemon.name }}</h2>
        <img
          :src="pokemon.sprites.front_default"
          :alt="pokemon.name"
          class="pokemon-img"
        />

        <div class="info-section">
          <h3>Habilidades</h3>
          <ul>
            <li v-for="a in abilities" :key="a">{{ a }}</li>
          </ul>

          <h3>Movimientos</h3>
          <ul class="moves-list">
            <li v-for="m in moves.slice(0, 10)" :key="m">{{ m }}</li>
          </ul>
        </div>
      </div>

      <div v-else class="empty-state">
        <p>Selecciona un Pokémon para ver sus detalles 🕹️</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "../lib/axios";
import { useRouter } from "vue-router";

const router = useRouter();


const logout = () => {
  localStorage.removeItem("user");
  router.push("/");
};


const pokemonName = ref("pikachu");
const pokemon = ref(null);
const pokemonList = ref([]);
const selectedGeneration = ref("1");


const fetchGeneration = async () => {
  try {
    const res = await axios.get(`generation/${selectedGeneration.value}`);
    const species = res.data.pokemon_species;

    
    const listWithId = species.map((p) => {
      const parts = p.url.split("/").filter(Boolean);
      const id = Number(parts[parts.length - 1]); 
      return { name: p.name, id };
    });

    
    listWithId.sort((a, b) => a.id - b.id);

    
    pokemonList.value = listWithId.map((p) => ({
      name: p.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`,
    }));

    pokemon.value = null;
  } catch (error) {
    console.error("Error al cargar la generación:", error);
  }
};



const fetchPokemon = async () => {
  try {
    const res = await axios.get(`pokemon/${pokemonName.value.toLowerCase()}`);
    pokemon.value = res.data;
  } catch {
    alert("Pokémon no encontrado");
  }
};


const loadPokemon = (name) => {
  pokemonName.value = name;
  fetchPokemon();
};


const abilities = computed(() =>
  pokemon.value ? pokemon.value.abilities.map((a) => a.ability.name) : []
);
const moves = computed(() =>
  pokemon.value ? pokemon.value.moves.map((m) => m.move.name) : []
);


onMounted(() => {
  fetchGeneration();
  fetchPokemon();
});
</script>

<style scoped>
.pokedex-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #ffde59, #ff914d);
  padding: 20px;
  color: #333;
  font-family: "Poppins", sans-serif;
}

.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.logout-btn {
  background: #ff5959;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.2s;
}

.logout-btn:hover {
  background: #ff3030;
}

.title {
  font-size: 2.2rem;
  color: #333;
}

.pokedex-layout {
  display: flex;
  background: white;
  border-radius: 16px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}


.pokemon-list {
  width: 35%;
  background: #f7f7f7;
  border-right: 2px solid #ddd;
  display: flex;
  flex-direction: column;
  padding: 15px;
}

.search-input {
  width: 100%;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #ccc;
  margin-bottom: 10px;
}

.search-btn {
  padding: 10px;
  background: #ff5959;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  margin-bottom: 15px;
  transition: background 0.2s;
}

.search-btn:hover {
  background: #ff3030;
}

.generation-selector {
  margin-bottom: 15px;
}

.generation-selector select {
  width: 100%;
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #bbb;
  outline: none;
  font-size: 14px;
}

.list-scroll {
  overflow-y: auto;
  flex: 1;
  max-height: 70vh;
}

.pokemon-item {
  display: flex;
  align-items: center;
  padding: 8px;
  margin-bottom: 8px;
  background: white;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
}

.pokemon-item:hover {
  background: #ffeaa7;
  transform: scale(1.02);
}

.pokemon-item.active {
  background: #ffcc70;
  font-weight: bold;
}

.pokemon-item img {
  width: 50px;
  height: 50px;
  margin-right: 10px;
}


.pokemon-details {
  flex: 1;
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(180deg, #ffffff 0%, #f1f1f1 100%);
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  transition: transform 0.3s, box-shadow 0.3s;
}

.pokemon-details:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
}

.pokemon-name {
  text-transform: capitalize;
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 15px;
}

.pokemon-img {
  width: 180px;
  height: 180px;
  margin-bottom: 20px;
  border-radius: 50%;
  background: #fff;
  padding: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.info-section {
  width: 100%;
  text-align: left;
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.info-section h3 {
  font-size: 1.2rem;
  margin-bottom: 8px;
  color: #555;
  display: inline-block;
  padding-bottom: 3px;
}

.info-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-section li {
  background: #ffebc8;
  margin-bottom: 5px;
  padding: 6px 10px;
  border-radius: 10px;
  text-transform: capitalize;
  font-weight: 500;
  color: #333;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.moves-list {
  max-height: 220px;
  overflow-y: auto;
  width: 100%;
}



.empty-state {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #555;
}
</style>
