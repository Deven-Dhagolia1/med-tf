import { useState } from "react";
import axios from "axios";

export default function Chat(){
  const [q, setQ] = useState("");
  const [ans, setAns] = useState("");
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/chat", { message: q, language: "en" });
      setAns(res.data.reply);
    } catch (e) {
      setAns("Error: " + (e.response?.data?.detail || e.message));
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold">🤖 Health Chatbot</h2>
      <textarea value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Ask MediBot a health question..." rows={4}></textarea>
      <div className="mt-3">
        <button onClick={ask} disabled={!q || loading}>{loading ? "Thinking..." : "Ask MediBot"}</button>
      </div>
      <div className="mt-3 bg-slate-900 p-4 rounded">{ans || "MediBot's answers will appear here."}</div>
    </div>
  );
}
