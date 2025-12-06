import { useState } from "react";
import axios from "axios";

export default function Summarizer(){
  const [text, setText] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  const summarize = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/summarize", { text, target: "patient" });
      setOut(res.data.summary);
    } catch (e) {
      setOut("Error: " + (e.response?.data?.detail || e.message));
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold">📝 Medical Report Summarizer</h2>
      <textarea value={text} onChange={(e)=>setText(e.target.value)} rows={6} placeholder="Paste a medical report..."></textarea>
      <div className="mt-3">
        <button onClick={summarize} disabled={!text || loading}>{loading ? "Summarizing..." : "Summarize"}</button>
      </div>
      <div className="mt-3 bg-slate-900 p-4 rounded">{out || "Summary will appear here."}</div>
    </div>
  );
}
