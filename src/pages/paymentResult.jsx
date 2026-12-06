import { Link } from 'react-router-dom'
import TransactionHeader from '../components/transactionHeader.jsx'
import successImage from '../assets/images/payment-success.png'
import pendingImage from '../assets/images/payment-pending.png'

export default function PaymentResult({ pending = false }) {
  return <>
    <TransactionHeader current={2} finished />
    <main className="container payment-result-page">
      <section className="payment-result-card">
        <img className="payment-result-art" src={pending ? pendingImage : successImage} alt="" />
        <h1>Pembayaran {pending ? 'Tertunda' : 'Berhasil'}!</h1>
        <p>Silakan cek email kamu untuk informasi lebih lanjut. Hubungi kami jika ada kendala.</p>
        <Link className="btn btn--primary" to="/orders">Lihat Detail Pesanan</Link>
      </section>
    </main>
  </>
}
