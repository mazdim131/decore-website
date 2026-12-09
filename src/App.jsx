import { useState } from "react";
import CardFasillities from "./components/CardFasillities";
import Button from "./components/Button";
import Navbar from "./components/Navbar";

function App() {
  const name = "Pendopo Tentrem";

  return (
    <div>
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1>Selamat Datang!</h1>
        <p>Anda memasuki laman {name}</p>

        <div className="grid grid-cols-2 gap-4">
          <CardFasillities
            title="Kolam Renang"
            description="Villa dilengkapi dengan fasilitas kolam renang keluarga"
          />

          <CardFasillities
            title="Pendopo"
            description="Villa dilengkapi dengan fasilitas Pendopo luas untuk acara"
          />
        </div>

        <div>{/* <Button title="Pesan" /> */}</div>
      </div>
    </div>
  );
}

export default App;
