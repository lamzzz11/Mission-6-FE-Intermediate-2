import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/footer.jsx'
import Navbar from '../components/navbar.jsx'
import InputField, { PhoneField } from '../components/inputField.jsx'
import { MAX_PHOTO_SIZE, readProfile, readProfilePhoto, saveProfile, saveProfilePhoto } from '../data/profile.js'

function AccountSidebar({ active }) {
  return (
    <aside className="account-sidebar">
      <h1>Ubah Profil</h1>
      <p>Ubah data diri Anda</p>
      <nav>
        <Link className={active === 'profile' ? 'is-active' : ''} to="/profile">♙ &nbsp; Profil Saya</Link>
        <Link className={active === 'classes' ? 'is-active' : ''} to="/my-courses">▣ &nbsp; Kelas Saya</Link>
        <Link className={active === 'orders' ? 'is-active' : ''} to="/orders">♧ &nbsp; Pesanan Saya</Link>
      </nav>
    </aside>
  )
}

export default function Profile() {
  const [saved, setSaved] = useState(false)
  const [profile, setProfile] = useState(readProfile)
  const [form, setForm] = useState(profile)
  const [passwords, setPasswords] = useState({ password: 'howyoulikethat', confirm: 'howyoulikethat' })
  const [formError, setFormError] = useState('')
  const [photo, setPhoto] = useState(readProfilePhoto)
  const [photoError, setPhotoError] = useState('')
  const photoInput = useRef(null)

  const handlePhotoChange = (event) => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) return setPhotoError('File harus berupa gambar.')
    if (file.size > MAX_PHOTO_SIZE) return setPhotoError('Ukuran foto maksimal 2 MB.')
    const reader = new FileReader()
    reader.onload = () => {
      setPhoto(reader.result)
      setPhotoError('')
      saveProfilePhoto(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setSaved(false)
  }
  const updatePassword = (field) => (event) => {
    setPasswords((current) => ({ ...current, [field]: event.target.value }))
    setSaved(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (passwords.password !== passwords.confirm) {
      setFormError('Konfirmasi password tidak sama dengan kata sandi.')
      return
    }
    const nextProfile = { ...form, name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() }
    saveProfile(nextProfile)
    setProfile(nextProfile)
    setForm(nextProfile)
    setFormError('')
    setSaved(true)
  }

  return <>
    <Navbar />
    <main className="container profile-page">
      <AccountSidebar active="profile" />
      <form className="content-panel profile-form" onSubmit={handleSubmit}>
        <div className="profile-heading">
          <img src={photo} alt="Foto profil" />
          <div>
            <h2>{profile.name}</h2>
            <p>{profile.email}</p>
            <button type="button" onClick={() => photoInput.current.click()}>Ganti Foto Profil</button>
            <input ref={photoInput} type="file" accept="image/*" hidden onChange={handlePhotoChange} />
            {photoError && <p className="profile-photo-error" role="alert">{photoError}</p>}
          </div>
        </div>
        <div className="profile-fields">
          <label>Nama Lengkap<input required value={form.name} onChange={updateField('name')} /></label>
          <label>E-Mail<input required type="email" value={form.email} onChange={updateField('email')} /></label>
          <label>Jenis Kelamin<select value={form.gender} onChange={updateField('gender')}><option>Perempuan</option><option>Laki-laki</option></select></label>
          <PhoneField label="No. Hp" required countryCode={form.countryCode} onCountryCodeChange={(countryCode) => { setForm((current) => ({ ...current, countryCode })); setSaved(false) }} value={form.phone} onChange={updateField('phone')} />
          <InputField label="Kata Sandi" type="password" required value={passwords.password} onChange={updatePassword('password')} />
          <InputField label="Konfirmasi Password" type="password" required value={passwords.confirm} onChange={updatePassword('confirm')} error={formError} />
        </div>
        <button className="btn btn--primary" type="submit">Simpan</button>
        {saved && <span className="profile-saved" role="status">Data tersimpan</span>}
      </form>
    </main>
    <Footer />
  </>
}
