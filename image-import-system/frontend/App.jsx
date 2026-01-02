import { useEffect, useState } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [images, setImages] = useState([]);

  const importImages = async () => {
    await fetch("/import/google-drive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folderUrl: url })
    });
    alert("Import started");
  };

  useEffect(() => {
    fetch("/images").then(res => res.json()).then(setImages);
  }, []);

  return (
    <div>
      <h1>Google Drive Image Import</h1>
      <input value={url} onChange={e => setUrl(e.target.value)} />
      <button onClick={importImages}>Import</button>

      <ul>
        {images.map(img => (
          <li key={img.id}>
            <img src={img.storage_path} width="100" />
            <p>{img.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
