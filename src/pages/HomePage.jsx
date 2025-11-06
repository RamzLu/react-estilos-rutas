import { useEffect, useState } from "react";
import { useCounter } from "../hooks/useCounter";
import { Navbar } from "../components/Navbar";
import { useFetch } from "../hooks/useFetch";
import { Loading } from "../components/Loading";
import { CharacterInfo } from "../components/CharacterInfo";

export const Home = () => {
  const { count, handleIncrement, handleDecrement } = useCounter(1);
  const url = `https://thesimpsonsapi.com/api/characters/${count}`;
  const { data, loading, hasError } = useFetch(url);
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 to-yellow-100">
      <Navbar />

      <main className="pt-20 flex flex-col items-center">
        <h1 className="text-center text-4xl font-bold text-yellow-600 drop-shadow-md">
          <Loading loading={loading} />
          {hasError && <h2>Error cargando. {hasError}</h2>}
        </h1>

        {!loading && !hasError && (
          <div className="mt-6">
            <CharacterInfo data={data} />
          </div>
        )}

        <div className="flex gap-4 mt-10 mb-10">
          <button
            onClick={handleDecrement}
            className="px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 font-bold text-blue-900 shadow-md transition-all"
          >
            Anterior
          </button>
          <button
            onClick={handleIncrement}
            className="px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 font-bold text-blue-900 shadow-md transition-all"
          >
            Siguiente
          </button>
        </div>
      </main>
    </div>
  );
};
