import { useState } from "react";
import { registerProperty } from "../api";

export default function Register() {
  const [id, setId] = useState("");
  const [location, setLocation] = useState("");
  const [result, setResult] = useState("");

  const submit = async () => {
    try {
      const res = await registerProperty({ id, location });
      setResult("Success! Tx: " + res.data.txHash);
    } catch (e) {
      setResult(e.response?.data?.error || "Error");
    }
  };

  return (
    <div>
      <h2>Register Property</h2>

      <input placeholder="Property ID"
             value={id}
             onChange={(e) => setId(e.target.value)} />

      <input placeholder="Location"
             value={location}
             onChange={(e) => setLocation(e.target.value)} />

      <button onClick={submit}>Register</button>

      <p>{result}</p>
    </div>
  );
}
