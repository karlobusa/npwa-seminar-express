import { useParams } from 'react-router-dom'
import { Details } from './Details.jsx'

export function RutaDetalja() {
  const { id } = useParams()
  return <Details key={id} id={id} />
}
