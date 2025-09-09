import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api"
const YELLOW = "#F0B90B"

export default function Header(){
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState("Checking…")
  const loc = useLocation()

  useEffect(() => { setOpen(false) }, [loc.pathname]) // close on route change

  useEffect(() => {
    fetch(`${API_BASE}/status`)
      .then(r=>r.json())
      .then(d=>setStatus(d?.ok?"Backend is running":"Backend not reachable"))
      .catch(()=>setStatus("Backend not reachable"))
  }, [])

  return (
    <header className="topbar">
      <div className="brand">
        <div className="cube" />
        <span>YourExchange</span>
      </div>

      <nav className={`nav ${open ? "open": ""}`}>
        <Link to="/">Home</Link>
        <a href="#" onClick={e=>e.preventDefault()}>Spot</a>
        <a href="#" onClick={e=>e.preventDefault()}>Futures</a>
        <a href="#" onClick={e=>e.preventDefault()}>Earn</a>
        <Link to="/dashboard">Wallet</Link>
      </nav>

      <div className="right">
        <small className="muted hide-sm">
          API: <span className="muted">{API_BASE}</span> — <b style={{color:YELLOW}}>{status}</b>
        </small>
        <button className="hamb" aria-label="Menu" onClick={()=>setOpen(v=>!v)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
