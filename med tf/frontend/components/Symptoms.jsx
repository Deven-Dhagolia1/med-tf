import { useState } from "react";
import axios from "axios";

export default function Symptoms(){
  const [symp, setSymp] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  const check = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/symptoms", {
        symptoms: symp.split(",").map(s=>s.trim()).filter(Boolean),
        age: 18,
        chronic_conditions: []
      });
      setOut(res.data.result);
    } catch (e) {
      setOut("Error: " + (e.response?.data?.detail || e.message));
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold">🩺 Symptom Checker (educational)</h2>
      <input placeholder="Enter symptoms, comma separated e.g. fever, cough" value={symp} onChange={(e)=>setSymp(e.target.value)} />
      <div className="mt-3">
        <button onClick={check} disabled={!symp || loading}>{loading ? "Checking..." : "Check"}</button>
      </div>
      <div className="mt-3 bg-slate-900 p-4 rounded">{out || "Results will appear here."}</div>
    </div>
  );
}
