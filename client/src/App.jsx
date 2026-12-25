import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Katalog } from './components/Katalog.jsx'
import { RutaDetalja } from './components/RutaDetalja.jsx'
import { Kosarica } from './components/Kosarica.jsx'
import { KosaricaProvider } from './context/KosaricaProvider.jsx'
import './App.css'

export default function App() {
  return (
    <KosaricaProvider>
      <BrowserRouter>
        <nav className="navigacija" aria-label="Glavna navigacija">
          <Link to="/">Katalog</Link>
          <Link className="kosarica-link" to="/kosarica">Košarica</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Katalog />} />
          <Route path="/vina/:id" element={<RutaDetalja />} />
          <Route path="/kosarica" element={<Kosarica />} />
        </Routes>
      </BrowserRouter>
    </KosaricaProvider>
  )
}
