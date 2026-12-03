import { useState } from "react";

export default function App() {
  const [hasil, setHasil] = useState("");

  async function cekKesehatanApi() {
    try {
      const respons = await fetch("/api/health");
      if (!respons.ok) throw new Error(`HTTP ${respons.status}`);
      setHasil(JSON.stringify(await respons.json()));
    } catch (error) {
      setHasil(error.message);
    }
  }

  return (
    <main>
      <h1>{import.meta.env.VITE_APP_TITLE}</h1>
      <button onClick={cekKesehatanApi}>Cek Kesehatan API</button>
      <pre role="status">{hasil}</pre>
    </main>
  );
}
