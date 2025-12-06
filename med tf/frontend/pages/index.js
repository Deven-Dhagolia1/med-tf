import Head from "next/head";
import Chat from "../components/Chat";
import Summarizer from "../components/Summarizer";
import Symptoms from "../components/Symptoms";

export default function Home(){
  return (
    <>
      <Head>
        <title>MediBot — AI Healthcare</title>
      </Head>
      <div className="container">
        <h1 className="text-3xl font-bold">🩺 MediBot</h1>
        <p className="warning mt-2">For educational purposes only — not a medical professional.</p>

        <div className="card">
          <Chat />
        </div>

        <div className="card">
          <Summarizer />
        </div>

        <div className="card">
          <Symptoms />
        </div>
      </div>
    </>
  );
}
