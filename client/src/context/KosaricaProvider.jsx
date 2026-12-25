import { useState } from 'react'
import { KosaricaContext } from './kosaricaContext.js'

export function KosaricaProvider({ children }) {
  const [stavke, setStavke] = useState([])

  function dodajVino(vino) {
    const vecDodano = stavke.some((stavka) => stavka.id === vino.id)

    if (vecDodano) {
      const noveStavke = stavke.map((stavka) => {
        if (stavka.id === vino.id) {
          return { ...stavka, kolicina: stavka.kolicina + 1 }
        }

        return stavka
      })

      setStavke(noveStavke)
    } else {
      const novaStavka = {
        id: vino.id,
        naziv: vino.naziv,
        kolicina: 1
      }

      setStavke([...stavke, novaStavka])
    }
  }

  return (
    <KosaricaContext.Provider value={{ stavke, dodajVino }}>
      {children}
    </KosaricaContext.Provider>
  )
}
