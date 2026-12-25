import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { KosaricaContext } from '../context/kosaricaContext.js'

export function Kosarica() {
  const { stavke } = useContext(KosaricaContext)

  return (
    <main>
      <Link to="/">Povratak u katalog</Link>
      <h1>Košarica</h1>
      {stavke.length === 0 ? (
        <p>Košarica je prazna.</p>
      ) : (
        <ul>
          {stavke.map((stavka) => (
            <li key={stavka.id}>{stavka.naziv} · količina: {stavka.kolicina}</li>
          ))}
        </ul>
      )}
    </main>
  )
}
