import { useState } from "react";
import { transferProperty } from "../api";

export default function Transfer() {
  const [id, setId] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [result, setResult] = useState("");

  const submit = async () => {
    try {
      const res = await transferProperty({ id, newOwner });
      setResult("Transferred! Tx: " + res.data.txHash);
    } catch (e) {
      setResult(e.response?.data?.error || "Error");
    }
  };

  return (
    <div>
      <h2>Transfer Property</h2>

      <input placeholder="Property ID"
             value={id}
             onChange={(e) => setId(e.target.value)} />

      <input placeholder="New Owner Address"
             value={newOwner}
             onChange={(e) => setNewOwner(e.target.value)} />

      <button onClick={submit}>Transfer</button>

      <p>{result}</p>
    </div>
  );
}
