export default function MarketsTable(){
  const rows = [
    {pair:"BTC/USDT", last: 64321.12, chg:-0.85, vol: "12,340 BTC"},
    {pair:"ETH/USDT", last:  3688.55, chg:-3.33, vol: "189,221 ETH"},
    {pair:"SOL/USDT", last:   145.78, chg:-4.77, vol: "1,020,122 SOL"},
    {pair:"BNB/USDT", last:   585.10, chg:-2.45, vol: "311,002 BNB"},
  ]
  return (
    <div className="table">
      <div className="tr th">
        <div>Pair</div><div>Last Price</div><div>24h Change</div><div>24h Volume</div>
      </div>
      {rows.map(r=>(
        <div className="tr" key={r.pair}>
          <div>{r.pair}</div>
          <div>{r.last.toLocaleString()}</div>
          <div className={r.chg>=0?"up":"down"}>
            {r.chg>0?"+":""}{r.chg.toFixed(2)}%
          </div>
          <div>{r.vol}</div>
        </div>
      ))}
    </div>
  )
}
