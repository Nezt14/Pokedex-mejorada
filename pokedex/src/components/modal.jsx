function Modal({ pokemon, cerrar }) {
  const sprite =
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default;

  return (
    <div className="modal-fondo" onClick={cerrar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{pokemon.name}</h2>

        <img src={sprite} alt={pokemon.name} />

        <p><strong>ID:</strong> {pokemon.id}</p>

        <p>
          <strong>Tipos:</strong>{" "}
          {pokemon.types.map(t => t.type.name).join(", ")}
        </p>

        <p><strong>Altura:</strong> {pokemon.height}</p>
        <p><strong>Peso:</strong> {pokemon.weight}</p>

        <h3>Stats</h3>
        {pokemon.stats.map((stat) => (
          <p key={stat.stat.name}>
            {stat.stat.name}: {stat.base_stat}
          </p>
        ))}

        <button onClick={cerrar}>Cerrar</button>
      </div>
    </div>
  );
}

export default Modal;