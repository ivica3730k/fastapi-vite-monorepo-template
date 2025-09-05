// src/App.tsx
import { useState } from "react";
import {
  factService,
  FactNotFoundError,
  ValidationError,
  FactServiceError,
} from "./services/factService";
import type { components } from "./api/api";

function App() {
  const [id, setId] = useState<number>(1);
  const [fact, setFact] = useState<components["schemas"]["FactDTO"] | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchFact = async () => {
    setLoading(true);
    setError(null);
    setFact(null);
    try {
      const data = await factService.getFact(id);
      setFact(data);
    } catch (err) {
      if (err instanceof FactNotFoundError) {
        setError("Fact not found");
      } else if (err instanceof ValidationError) {
        setError(`Validation error: ${err.message}`);
      } else if (err instanceof FactServiceError) {
        setError(`Service error: ${err.message}`);
      } else {
        setError("Unexpected error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Fetch a Fact by ID</h1>

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(Number(e.target.value))}
          placeholder="Enter fact ID"
          style={{ padding: "0.5rem", width: "5rem", marginRight: "0.5rem" }}
        />
        <button onClick={fetchFact} style={{ padding: "0.5rem 1rem" }}>
          Get Fact
        </button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      {fact && (
        <div style={{ marginTop: "1rem" }}>
          <h2>Fact ID: {fact.id}</h2>
          <p>{fact.fact}</p>
        </div>
      )}
    </div>
  );
}

export default App;
