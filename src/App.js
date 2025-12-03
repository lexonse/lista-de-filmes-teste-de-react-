import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./componentes/Navbar";
import Footer from "./componentes/Footer";

import Home from "./paginas/Home";
import Filmes from "./paginas/Filmes";
import Sobre from "./paginas/Sobre";
import Login from "./paginas/Login";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
<Route path="/filmes" element={<Filmes />} />
<Route path="/sobre" element={<Sobre />} />
<Route path="/login" element={<Login />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
