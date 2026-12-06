import { Link } from 'react-router-dom'
import { NavbarMenu } from './navbar.jsx'
import useIsMobile from '../hooks/useIsMobile.js'
import logo from '../assets/logo.svg'

const STEPS = ['Pilih Metode', 'Bayar', 'Selesai']

export default function TransactionHeader({ current, finished = false }) {
  const isMobile = useIsMobile()
  return (
    <header className="transaction-header">
      <Link to="/home" aria-label="Kembali ke beranda"><img src={logo} alt="videobelajar" /></Link>
      {isMobile && <NavbarMenu />}
      <ol className="transaction-steps">
        {STEPS.map((step, index) => {
          const isCurrent = finished && index === current
          const className = isCurrent ? 'is-current' : index <= current ? 'is-active' : ''
          return (
            <li className={className} key={step}>
              <span>{index < current ? '✓' : index + 1}</span>{step}
            </li>
          )
        })}
      </ol>
    </header>
  )
}
