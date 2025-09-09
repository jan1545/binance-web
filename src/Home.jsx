import MarketsTable from "./MarketsTable"

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api"

const movers = [
  {sym:"BTC", name:"Bitcoin",  change:-0.85},
  {sym:"ETH", name:"Ethereum", change:-3.33},
  {sym:"XRP", name:"XRP",      change:-0.30},
  {sym:"USDT",name:"Tether",   change: 0.01},
  {sym:"BNB", name:"BNB",      change:-2.45},
  {sym:"SOL", name:"Solana",   change:-4.77},
]

export default function Home(){
  return (
    <>
      <section className="hero">
        <h1>Welcome to YourExchange</h1>
        <p className="muted">Low fees. Fast trading. Secure wallet.</p>
        <div className="cta-row">
          <a className="btn btn-yellow" href="/dashboard">Go to Wallet</a>
          <a className="btn" href="#">Trade Now</a>
        </div>
      </section>

      <section className="panel">
        <h3>Top Movers</h3>
        <div className="mover-row">
          {movers.map(m => (
            <div className="mover" key={m.sym}>
              <div className="coin">
                <div className={`badge ${m.sym.toLowerCase()}`}>{m.sym[0]}</div>
                <div>
                  <div className="sym">{m.sym}</div>
                  <div className={`chg ${m.change>=0?"up":"down"}`}>
                    {m.change>0?"+":""}{m.change.toFixed(2)}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>Markets</h3>
        <MarketsTable />
      </section>

      <section className="grid2">
        <div className="panel">
          <h3>Earn</h3>
          <p>Stake popular coins and earn rewards. Flexible terms with transparent APYs.</p>
        </div>
        <div className="panel">
          <h3>Download the App</h3>
          <p>Trade anywhere with our mobile apps for iOS and Android.</p>
        </div>
      </section>
    </>
  )
}
