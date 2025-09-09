export default function OrderBook({symbol}){
  const rows = Array.from({length:20}).map((_,i)=>({ price:(100+i).toFixed(2), qty:(Math.random()*50).toFixed(3)}));
  return (
    <div>
      <div style={{fontWeight:600, marginBottom:6}}>Order Book</div>
      <div style={{display:'grid', rowGap:4}}>
        {rows.slice(0,10).map((r, i)=>(
          <div key={'a'+i} className='depth-row'>
            <span style={{color:'var(--red)'}}>{r.price}</span>
            <span style={{opacity:.7}}>{r.qty}</span>
          </div>
        ))}
        {rows.slice(10,20).map((r, i)=>(
          <div key={'b'+i} className='depth-row buy'>
            <span style={{color:'var(--green)'}}>{r.price}</span>
            <span style={{opacity:.7}}>{r.qty}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
