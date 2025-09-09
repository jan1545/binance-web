import React, { useEffect, useState } from 'react';

export default function CoinTicker(){
  const [coins,setCoins] = useState([]);
  useEffect(()=>{
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=12&page=1&sparkline=false')
      .then(r=>r.json()).then(setCoins).catch(()=>setCoins([]));
  },[]);
  return (
    <div className="card">
      <div className="flex" style={{justifyContent:'space-between'}}>
        <h2>Top Movers</h2>
        <span className="status">Data by CoinGecko</span>
      </div>
      <div className="ticker">
        {coins.map(c=>(
          <div className="coin" key={c.id}>
            <div className="flex" style={{justifyContent:'space-between'}}>
              <div className="sym">{c.symbol?.toUpperCase()}</div>
              <img src={c.image} alt={c.symbol} width="20" height="20" style={{borderRadius:4}}/>
            </div>
            <div className="price" style={{marginTop:6,fontSize:18}}></div>
            <div className={c.price_change_percentage_24h>=0?'green':'red'}>
              {c.price_change_percentage_24h?.toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
