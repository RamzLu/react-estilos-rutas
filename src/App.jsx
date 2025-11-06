import { useState } from "react";
import reactLogo from "./assets/react.svg";

import "./App.css";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <main>
        <div className="h-[200vh] w-full bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 pt-20">
          <h1 className="text-center text-4xl font-bold text-white">Hola</h1>
          <p className="text-center text-lg text-white/70 mt-4">Adios</p>
        </div>
      </main>
    </div>
  );
}

export default App;
