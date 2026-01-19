import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/api/notes");
    setNotes(res.data);
  };

  const addNote = async () => {
    await axios.post("http://localhost:5000/api/notes", { title, content });
    setTitle(""); setContent("");
    fetchNotes();
  };

  useEffect(() => { fetchNotes(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Notes Management App</h2>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <br/>
      <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
      <br/>
      <button onClick={addNote}>Add Note</button>
      <ul>
        {notes.map(n => <li key={n._id}>{n.title}</li>)}
      </ul>
    </div>
  );
}

export default App;
