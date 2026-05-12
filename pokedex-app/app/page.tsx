"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [pokemon, setPokemon] = useState<any>(null);
  const [pokemonList, setPokemonList] = useState<any[]>([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchPokemonList();
  }, []);

  const fetchPokemonList = async () => {
    const pokemonArray = [];

    for (let i = 1; i <= 60; i++) {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${i}`
      );

      const data = await res.json();
      pokemonArray.push(data);
    }

    setPokemonList(pokemonArray);
  };

  const fetchPokemon = async () => {
    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
      );

      if (!res.ok) throw new Error("Not found");

      const data = await res.json();
      setPokemon(data);
    } catch (error) {
      alert("Pokemon not found!");
      setPokemon(null);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={styles.title}>Pokédex</h1>

      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="  Enter Pokémon name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={fetchPokemon} style={styles.button}>
          Search
        </button>
      </div>

      {pokemon && (
        <div style={styles.card}>
          <h2><strong>{pokemon.name.toUpperCase()}</strong></h2>

          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
          />

          <p>Height: {pokemon.height}</p>
          <p>Weight: {pokemon.weight}</p>
        </div>
      )}

      <h2 style={{ marginTop: "40px" }}>Featured Pokémon</h2>

      <div style={styles.grid}>
        {pokemonList.map((poke) => (
          <div key={poke.id} style={styles.smallCard}>
            <h3>{poke.name.toUpperCase()}</h3>

          <img
            src={poke.sprites.front_default}
            alt={poke.name}
            style={{
              display: "block",
              margin: "0 auto",
            }}
          />

            <p>Height: {poke.height}</p>
            <p>Weight: {poke.weight}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles: any = {
  title: {
    fontSize: "40px",
    color: "#ff1c1c",
    textShadow: "2px 2px 0px black",
    marginBottom: "20px",
  },

  card: {
    textAlign: "center",
    marginTop: "20px",
    padding: "25px",
    border: "2px solid #ff1c1c",
    borderRadius: "15px",
    display: "inline-block",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    backgroundColor: "#ffffff",
    color: "black",
  },

  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    backgroundColor: "#ff1c1c",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  smallCard: {
    textAlign: "center",
    marginTop: "20px",
    padding: "20px",
    border: "2px solid #ff1c1c",
    borderRadius: "15px",
    display: "inline-block",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    backgroundColor: "#ffffff",
    color: "black",
  },
};