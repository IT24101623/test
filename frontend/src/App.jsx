import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function App() {
  const [firstInput, setFirstInput] = useState("");
  const [secondInput, setSecondInput] = useState("");
  const [entries, setEntries] = useState([]);
  const [message, setMessage] = useState("");

  async function fetchEntries() {
    try {
      const response = await axios.get(`${API_URL}/entries`);
      setEntries(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load entries");
    }
  }

  useEffect(() => {
    fetchEntries();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      await axios.post(`${API_URL}/entries`, { firstInput, secondInput });
      setMessage("Saved successfully");
      setFirstInput("");
      setSecondInput("");
      fetchEntries();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save entry");
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Simple MERN Form</h1>
        <p>Enter any two values and save them in MongoDB.</p>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="First input"
            value={firstInput}
            onChange={(event) => setFirstInput(event.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Second input"
            value={secondInput}
            onChange={(event) => setSecondInput(event.target.value)}
            required
          />

          <button type="submit">Save</button>
        </form>

        {message && <p className="message">{message}</p>}

        <div className="listWrap">
          <h2>Saved Entries</h2>
          {entries.length === 0 ? (
            <p>No entries yet</p>
          ) : (
            <ul>
              {entries.map((entry) => (
                <li key={entry._id}>
                  <strong>{entry.firstInput}</strong> | {entry.secondInput}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
