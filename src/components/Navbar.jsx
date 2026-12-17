import { Link } from 'react-router'

function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '16px', padding: '12px' }}>
      <Link to="/">Mašīnas</Link>
      <Link to="/cars/create">Pievienot mašīnu</Link>
    </nav>
  )
}

export default Navbar