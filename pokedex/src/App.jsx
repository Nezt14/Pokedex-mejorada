import { useState } from "react";
import { usePokemon } from "./hooks/usePokemon";
import { PokemonCard } from "./components/pokemonCard";
import { SearchBar } from "./components/searchBar";
import Boton from "./components/buttonInteract";
import Modal from "./components/modal";
import "./App.css";

function App() {
  const { pokemonList, loading, error } = usePokemon(20);

  const [search, setSearch] = useState("");
  const [tipoSeleccionado, setTipoSeleccionado] = useState("todos");
  const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);

  const filtered = pokemonList.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (tipoSeleccionado === "todos" ||
      p.types.some(t => t.type.name === tipoSeleccionado))
  );

  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="app">
      <header>
        <h1>Pokédex</h1>
        <SearchBar value={search} onChange={setSearch} />
      </header>

      <div className="filtros">
        <Boton tipo="todos" setTipoSeleccionado={setTipoSeleccionado} activo={tipoSeleccionado === "todos"} />
        <Boton tipo="fire" setTipoSeleccionado={setTipoSeleccionado} activo={tipoSeleccionado === "fire"} />
        <Boton tipo="water" setTipoSeleccionado={setTipoSeleccionado} activo={tipoSeleccionado === "water"} />
        <Boton tipo="grass" setTipoSeleccionado={setTipoSeleccionado} activo={tipoSeleccionado === "grass"} />
        <Boton tipo="bug" setTipoSeleccionado={setTipoSeleccionado} activo={tipoSeleccionado === "bug"} />
      </div>

      {loading ? (
        <div className="loading">Cargando Pokémon...</div>
      ) : (
        <main className="grid">
          {filtered.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onClick={() => setPokemonSeleccionado(pokemon)}
            />
          ))}
        </main>
      )}

      {pokemonSeleccionado && (
        <Modal
          pokemon={pokemonSeleccionado}
          cerrar={() => setPokemonSeleccionado(null)}
        />
      )}
    </div>
  );
}

export default App;