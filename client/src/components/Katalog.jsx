import { useEffect, useState } from 'react'
import { Rezultati } from './Rezultati.jsx'
import { useDropdown } from '../hooks/useDropdown.jsx'

const API = 'http://127.0.0.1:3001'

export function Katalog() {
  const [vrste, setVrste] = useState([])
  const [sorte, setSorte] = useState([])
  const [rezultati, setRezultati] = useState([])
  const [odabirSorte, sorta, setSorta] = useDropdown(
    'Sorta', [{ id: '', naziv: 'Sve sorte' }, ...sorte], '',
  )

  function ponistiSortu() {
    setSorta('')
    setSorte([])
  }

  const [odabirVrste, vrsta] = useDropdown(
    'Vrsta vina', [{ id: '', naziv: 'Sva vina' }, ...vrste], '', ponistiSortu,
  )

  useEffect(() => {
    fetch(`${API}/vrste`)
      .then((odgovor) => odgovor.json())
      .then(setVrste)
      .catch(console.error)
  }, [])

  useEffect(() => {
    if (vrsta === '') {
      fetch(`${API}/sorte`)
        .then((odgovor) => odgovor.json())
        .then(setSorte)
        .catch(console.error)
    } else {
      fetch(`${API}/vrste/${vrsta}/sorte`)
        .then((odgovor) => odgovor.json())
        .then(setSorte)
        .catch(console.error)
    }
  }, [vrsta])

  function primijeniFilter(event) {
    event.preventDefault()

    fetch(`${API}/vina`)
      .then((odgovor) => odgovor.json())
      .then((vina) => {
        const filtriranaVina = vina.filter((vino) => {
          const odgovaraVrsti = vrsta === '' || vino.vrsta === vrsta
          const odgovaraSorti = sorta === '' || vino.sorta === sorta

          return odgovaraVrsti && odgovaraSorti
        })

        setRezultati(filtriranaVina)
      })
      .catch(console.error)
  }

  return (
    <main>
      <h1>Katalog dalmatinskih vina</h1>
      <form onSubmit={primijeniFilter}>
        {odabirVrste}
        {odabirSorte}
        <button type="submit">Prikaži vina</button>
      </form>
      <Rezultati vina={rezultati} />
    </main>
  )
}
