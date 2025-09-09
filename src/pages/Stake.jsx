import React from "react";

export default function Stake() {
  return (
    <div style={{ color:"#cfcfd2", padding:"12px 0" }}>
      <h2 style={{ color:"#fff" }}>Stake</h2>
      <p>Stake tokens to earn rewards.</p>
      <div style={{ display:"grid", gap:12 }}>
        {[
          {sym:"BTC", apy:3.5},
          {sym:"ETH", apy:4.2},
          {sym:"SOL", apy:6.0}
        ].map((row)=>(
          <div key={row.sym} style={{ padding:16, border:"1px solid #232327", borderRadius:8, display:"flex", justifyContent:"space-between" }}>
            <div>{row.sym}</div>
            <div>APY {row.apy}%</div>
            <button style={{ padding:"6px 10px", borderRadius:6, border:"none",
                              background:"#2a2a2e", color:"#fff" }}>
              Stake
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
