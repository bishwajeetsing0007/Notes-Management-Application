
import AddNote from "../components/notes/AddNote";
import NotesList from "../components/notes/NotesList";

export default function Home() {
  return (
    <div>
      <h2>Notes App</h2>
      <AddNote refresh={() => window.location.reload()} />
      <NotesList />
    </div>
  );
}
