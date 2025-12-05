import React, { useState } from "react";
import { Classes } from "./classesDoBf/classes.jsx";
import { ChevronUp } from "lucide-react";

const App = () => {
  const [soldados, setSoldados] = useState([
    { classe: "Assault", img: "/bf/assault.jpg", info: false },
    { classe: "Engineer", img: "/bf/engineer.webp", info: false },
    { classe: "Recon", img: "/bf/recon.png", info: false },
    { classe: "Support", img: "/bf/support.png", info: false },
  ]);

  const [selectedSoldado, setSelectedSoldado] = useState("todos");

  const toggleInfo = (classe) => {
    setSoldados((prev) =>
      prev.map((s) => (s.classe === classe ? { ...s, info: !s.info } : s))
    );
  };

  const soldadoFiltrado = soldados
    .filter((soldado) => {
      if (selectedSoldado === "todos") {
        return true;
      }
      return soldado.classe === selectedSoldado;
    })
    .map((soldado) => (
      <div
        key={soldado.classe}
        className="flex flex-col items-center m-4 border-2 border-stone-800 p-4 bg-stone-400/30 rounded-md hover:scale-105 "
      >
        <img src={soldado.img} alt={soldado.classe} className="w-48 h-auto" />
        <p className="text-lg font-bold mt-2">{soldado.classe}</p>
        <button
          className="cursor-pointer flex items-center gap-2"
          onClick={() => toggleInfo(soldado.classe)}
        >
          {soldado.info ? "Saber menos" : "Saber mais..."}

          <ChevronUp
            className={`transition-transform duration-300 ${
              soldado.info ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
        <div
          className={`mt-2 w-full md:max-w-[32rem] ${soldado.info ? "" : "hidden"}`}
        >
          <Classes classe={soldado.classe} />
        </div>
      </div>
    ));

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-stone-200 md:p-6 ">
      <div className="flex flex-col items-center justify-center md:border-2 border-stone-800 shadow-lg shadow-stone-950/20 p-4 rounded-md">
        <h1 className="text-lg font-bold mb-4 text-center cursor-default">
          Classes de soldados do Battlefield
        </h1>

        <div className="flex justify-evenly gap-2 mb-4">
          <button
            className={`${selectedSoldado === "todos" ? "bg-red-800" : "bg-stone-700"} text-stone-200 hover:transition-transform hover:scale-105  focus:scale-110 rounded-md p-2`}
            onClick={() => setSelectedSoldado("todos")}
          >
            Todos
          </button>
          <button
            className={`${selectedSoldado === "Assault" ? "bg-red-800" : "bg-stone-700"} text-stone-200 hover:transition-transform hover:scale-105  focus:scale-110 rounded-md p-2`}
            onClick={() => setSelectedSoldado("Assault")}
          >
            Assault
          </button>
          <button
            className={`${selectedSoldado === "Engineer" ? "bg-red-800" : "bg-stone-700"} text-stone-200 hover:transition-transform hover:scale-105  focus:scale-110 rounded-md p-2`}
            onClick={() => setSelectedSoldado("Engineer")}
          >
            Engineer
          </button>
        </div>

        <div className="flex justify-evenly gap-2 mb-4">
          <button
            className={`${selectedSoldado === "Recon" ? "bg-red-800" : "bg-stone-700"} text-stone-200 hover:transition-transform hover:scale-105  focus:scale-110 rounded-md p-2`}
            onClick={() => setSelectedSoldado("Recon")}
          >
            Recon
          </button>
          <button
            className={`${selectedSoldado === "Support" ? "bg-red-800" : "bg-stone-700"} text-stone-200 hover:transition-transform hover:scale-105  focus:scale-110 rounded-md p-2`}
            onClick={() => setSelectedSoldado("Support")}
          >
            Support
          </button>
        </div>

        {soldadoFiltrado}
      </div>
      <footer className="text-center text-sm text-stone-600 mt-4 cursor-default">
        &copy; 2025 desenvolvido por Pedro Paulo
      </footer>
    </div>
  );
};

export default App;
