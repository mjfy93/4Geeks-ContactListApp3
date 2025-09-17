import { Link } from 'react-router'
import './Navbar.css'

export default function Navbar() {
  return (
    <button className='addContact'>
      <nav>
        <Link to='/addContact'>Add Contact</Link>
      </nav>
    </button>
  )
}