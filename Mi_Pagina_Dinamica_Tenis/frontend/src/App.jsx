
import "./App.css";

import Header from "./components/Header";

import Inicio from "./Pagues/Inicio";
import SobreNosotros from "./Pagues/SobreNosotros";
import MisionVision from "./Pagues/MisionVision";
import Servicios from "./Pagues/Servicios";
import Clientes from "./Pagues/Clientes";
import Galeria from "./Pagues/Galeria";
import Testimonios from "./Pagues/Testimonios";
import Contacto from "./Pagues/Contacto";
import Redes from "./Pagues/Redes";
import AvisoLegal from "./Pagues/AvisoLegal";
import Fabricantes from "./Pagues/Fabricantes";
import Articulos from "./Pagues/Articulos";




function App() {
  return (
    <>
      <Header />

      <main>
        <Inicio />
        <SobreNosotros />
        <MisionVision />
        <Servicios />
        <Clientes />
        <Galeria  />
        <Testimonios />
        <Contacto />
        <Redes />
        <AvisoLegal />
        
         {/* Administración */}
        <Fabricantes />
        <Articulos />
        
      </main>
    </>
  );
}

export default App;
