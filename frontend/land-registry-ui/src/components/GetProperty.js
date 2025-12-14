import { useState } from "react";
import { getProperty } from "../api";

export default function GetProperty() {
  const [id, setId] = useState("");
  const [property, setProperty] = useState(null);
  const [error, setError] = useState("");

  const submit = async () => {
    try {
      const res = await getProperty(id);
      setProperty(res.data);
      setError("");
    } catch (e) {
      setError(e.response?.data?.error || "Error");
      setProperty(null);
    }
  };

  return (
    <div>
      <h2>Get Property</h2>

      <input placeholder="Property ID"
             value={id}
             onChange={(e) => setId(e.target.value)} />

      <button onClick={submit}>Search</button>

      {property && (
        <div>
          <p><b>ID:</b> {property[0]}</p>
          <p><b>Location:</b> {property[1]}</p>
          <p><b>Owner:</b> {property[2]}</p>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
