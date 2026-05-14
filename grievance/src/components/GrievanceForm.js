import React, { useState } from "react";
import axios from "axios";

export default function GrievanceForm({ onResult }){
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [responseData, setResponseData] = useState(null);

  async function handleSubmit(e){
    e && e.preventDefault();
    setError(null);
    if(!text.trim()){
      setError("Please enter grievance text.");
      return;
    }
    setLoading(true);
    try{
      const res = await axios.post("/api/analyze", { text });
      setResponseData(res.data);
      onResult && onResult(res.data);
    }catch(err){
      console.error(err);
      setError(err?.response?.data?.error || "Server error");
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h3 style={{marginTop:0}}>Submit Grievance</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="label">Describe the issue</label>
          <textarea value={text} onChange={(e)=>setText(e.target.value)} placeholder="e.g. My VPN login stopped working since yesterday..." />
        </div>

        <div style={{display:"flex",gap:10}}>
          <button className="cta primary" type="submit" disabled={loading}>{loading? "Analyzing...":"Analyze & Submit"}</button>
          <button type="button" className="cta ghost" onClick={()=>{ setText(""); setResponseData(null); setError(null); }}>Reset</button>
        </div>
      </form>

      {error && <div className="result-card" style={{marginTop:12,color:"#b91c1c"}}>{error}</div>}

      {responseData && (
        <div className="result-card">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div className="small">Department</div>
              <div style={{fontSize:18,fontWeight:700}}>{responseData.department}</div>
            </div>

            <div style={{textAlign:"right"}}>
              <div className="small">Urgency</div>
              <div className={"pulse " + (responseData.urgency === "High" ? "high" : responseData.urgency === "Medium" ? "medium" : "low")}>{responseData.urgency}</div>
            </div>
          </div>

          <div style={{marginTop:10}} className="small">
            Duplicate: {responseData.duplicate ? `Yes (score ${responseData.duplicate_score})` : "No"}
          </div>
        </div>
      )}
    </div>
  );
}
