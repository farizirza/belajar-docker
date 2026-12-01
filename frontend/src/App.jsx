import { useState } from "react";

export default function App() {
  const [hasil, setHasil] = useState("");

  async function panggilApi(path, method = "GET") {
    try {
      const respons = await fetch(path, { method });
      if (!respons.ok) throw new Error(`HTTP ${respons.status}`);
      setHasil(JSON.stringify(await respons.json()));
    } catch (error) {
      setHasil(error.message);
    }
  }

  return (
    <main>
      <h1>{import.meta.env.VITE_APP_TITLE}</h1>
      <button onClick={() => panggilApi("/api/db")}>Cek database</button>
      <button onClick={() => panggilApi("/api/email", "POST")}>
        Kirim email uji
      </button>
      <pre role="status">{hasil}</pre>
    </main>
  );
}
