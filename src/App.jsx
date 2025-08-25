
import './App.css'
import NavBar from './components/NavBarra'
import Portada from './components/Portada'
import Tajetas from './components/Tarjetas'
import portada from './assets/portada.jpg'
import dulces from './assets/dulces.jpg'
import portada2 from './assets/portada2.jpg'
import pescados from './assets/pescados.jpg'
import pastas from './assets/pastas.jpg'
import local from './assets/local.jpg'
import Conocenos from './components/Conocenos'




export default function App() {
  return (
    <>
      <NavBar />
      <Portada />
      <h2 className='text-center my-5'>Productos disponibles</h2>
      <div className="container my-2">
        <div className="row">
          <div className="col-md-4">
            <Tajetas
              titulo={"Carnes"}
              imagen={portada}
              texto={"Disfruta de diferentes tipos de carnes disponibles en nuestra carta"}
            />
          </div>
          <div className="col-md-4">
            <Tajetas
              titulo="Dulces"
              imagen={dulces}
              texto={"Desayunos con dulces, bebidas y jugos naturales "}
            />
          </div>
          <div className="col-md-4">
            <Tajetas
              titulo={"Variedades de platos"}
              imagen={portada2}
              texto={"Descubre la variedad de platos disponibles en nuestra carta"}
            />
          </div>
          <div className="col-md-4">
            <Tajetas
              titulo="Productos del mar"
              imagen={pescados}
              texto={"Descubre la variedad de productos del mar disponibles en nuestra carta"}
            />
          </div>
          <div className="col-md-4">
            <Tajetas
              titulo="Pastas"
              imagen={pastas}
              texto={"Descubre la variedad de pastas disponibles en nuestra carta"}
            />
          </div>
        </div>
      </div>
      <hr />
      <h2 className='text-center my-5'>Conocenos</h2>
      <Conocenos
        image={local}
        texto={"Ven a disfrutar un calido ambiente en nuestro local, ubicado en Avenida siempre viva 123, sprinfield"}
      />

    </>
  )
}
