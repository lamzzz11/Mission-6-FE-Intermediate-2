import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useIsMobile from '../hooks/useIsMobile.js'
import { PHOTO_CHANGE_EVENT, readProfilePhoto } from '../data/profile.js'
import logoutIcon from '../assets/icons/logout.svg'
import menuIcon from '../assets/icons/menu.svg'
import logo from '../assets/logo.svg'

const ACCOUNT_MENU = [
  { label: 'Profil Saya', to: '/profile' },
  { label: 'Kelas Saya', to: '/my-courses' },
  { label: 'Pesanan Saya', to: '/orders' },
]

export function NavbarMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const [avatar, setAvatar] = useState(readProfilePhoto)

  useEffect(() => {
    const handlePhotoChange = (event) => setAvatar(event.detail)
    window.addEventListener(PHOTO_CHANGE_EVENT, handlePhotoChange)
    return () => window.removeEventListener(PHOTO_CHANGE_EVENT, handlePhotoChange)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setIsOpen(false)
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const toggleMenu = () => setIsOpen((prev) => !prev)
  const closeMenu = () => setIsOpen(false)

  const handleLogout = () => {
    closeMenu()
    navigate('/login')
  }

  return (
    <nav className="navbar__menu" ref={menuRef}>
      {isMobile ? (
        <button
          type="button"
          className="navbar__burger"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
        >
          <img src={menuIcon} alt="" />
        </button>
      ) : (
        <>
          <Link to="/courses" className="navbar__link">
            Kategori
          </Link>
          <button
            type="button"
            className="navbar__avatar"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label="Menu akun"
          >
            <img src={avatar} alt="" />
          </button>
        </>
      )}

      {isOpen && (
        <ul className={`navbar__dropdown${isMobile ? ' navbar__dropdown--mobile' : ''}`}>
          {isMobile && (
            <li>
              <Link to="/courses" className="navbar__dropdown-item" onClick={closeMenu}>
                Kategori
              </Link>
            </li>
          )}
          {ACCOUNT_MENU.map(({ label, to }) => (
            <li key={label}>
              <Link to={to} className="navbar__dropdown-item" onClick={closeMenu}>{label}</Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="navbar__dropdown-item navbar__dropdown-item--danger"
              onClick={handleLogout}
            >
              Keluar
              <img src={logoutIcon} alt="" />
            </button>
          </li>
        </ul>
      )}
    </nav>
  )
}

export default function Navbar({ showMenu = true, logoTo = '/home' }) {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to={logoTo} className="navbar__logo">
          <img src={logo} alt="videobelajar" />
        </Link>
        {showMenu && <NavbarMenu />}
      </div>
    </header>
  )
}
