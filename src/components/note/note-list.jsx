import { useSearchParams } from "react-router-dom";
import { EmptyMessage } from "../empty-message";
import { NoteListItem } from "./note-list-item";

export function NoteList({ notes = [], emptyMessageProps }) {
  const [search, setSearchParams] = useSearchParams();

  const searchQuery = search.get("search") || "";
  const filteredNotes = notes.filter((note) => {
    return note.title.toLowerCase().includes(searchQuery);
  });

  function handleOnSearch(e) {
    setSearchParams({ search: e.target.value });
  }

  return (
    <div className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Cari catatan kamu . . ."
        className="sm:w-fit"
        value={searchQuery}
        onChange={handleOnSearch}
      />

      {filteredNotes.length === 0 ? (
        <EmptyMessage {...emptyMessageProps} />
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredNotes.map((note) => (
            <NoteListItem key={note.id} note={note} />
          ))}
        </section>
      )}
    </div>
  );
}
