
import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function NotesList() {
  const [notes, setNotes] = useState([]);

  const load = async () => {
    const res = await api.get("/");
    setNotes(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <ul>
      {notes.map(n => <li key={n._id}>{n.title}</li>)}
    </ul>
  );
}
