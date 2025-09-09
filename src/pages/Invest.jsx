import React from "react";

export default function Invest() {
  return (
    <div style={{ color:"#cfcfd2", padding:"12px 0" }}>
      <h2 style={{ color:"#fff" }}>Invest</h2>
      <p>Pick a plan and allocate funds.</p>
      <div style={{ display:"grid", gap:12 }}>
        {["Starter","Growth","Pro"].map((name,i)=>(
          <div key={name} style={{ padding:16, border:"1px solid #232327", borderRadius:8 }}>
            <div style={{ color:"#fff", fontWeight:600 }}>{name}</div>
            <div style={{ opacity:.8, fontSize:14 }}>APY {(i+1)*4}%</div>
            <button style={{ marginTop:8, padding:"6px 10px", borderRadius:6, border:"none",
                              background:"#f0c200", color:"#0b0b0c", fontWeight:600 }}>
              Invest
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
