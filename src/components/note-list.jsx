import { NoteListItem } from "./note-list-item";

export function NoteList({ notes, onArchive, onDelete, onActivate }) {
  if (notes.length === 0) {
    return (
      <p className="text-center text-xl font-bold max-w-3xl mx-auto">
        Belum ada catatan
      </p>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {notes.map((note) => (
        <NoteListItem
          key={note.id}
          note={note}
          onArchive={onArchive}
          onDelete={onDelete}
          onActivate={onActivate}
        />
      ))}
    </section>
  );
}
