import React from "react";

export default function Landing({ onStart }){
  return (
    <div className="hero">
      <div className="hero-left card">
        <h2>Smarter grievance handling for your org</h2>
        <p>Automatically detect department, urgency and duplicates. Save time, route issues faster, and get analytics.</p>

        <div className="cta-row">
          <button className="cta primary" onClick={onStart}>Submit a Grievance</button>
          <button className="cta ghost" onClick={()=>window.scrollTo({top:600, behavior:"smooth"})}>See Dashboard</button>
        </div>

        <div style={{marginTop:18}}>
          <div className="small">Why choose us?</div>
          <ul style={{marginTop:8}}>
            <li>AI-assisted classification</li>
            <li>Duplicate detection to reduce noise</li>
            <li>Interactive dashboard and history</li>
          </ul>
        </div>
      </div>

      <div className="hero-right">
        <h3 style={{marginTop:0}}>Quick demo</h3>
        <p className="small">Paste a grievance below to see instant predictions for department and urgency.</p>
      </div>
    </div>
  );
}
