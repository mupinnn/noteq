import { useState } from "react";
import { RiAddFill } from "react-icons/ri";
import { useSearchParams } from "react-router-dom";
import { getInitialData, notesSearchFilter } from "../utils";
import { NoteTabs } from "../components/note-tabs";
import { NoteList } from "../components/note-list";
import { NoteForm } from "../components/note-form";
import { Dialog } from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { useToggle } from "../hooks/use-toggle";

export function HomePage() {
  const [notes, setNotes] = useState(() => getInitialData());
  const [tab, setTab] = useState("active");
  const [searchParams, setSearchParams] = useSearchParams();
  const [showNoteFormDialog, toggleNoteFormDialog] = useToggle();

  const searchQuery = searchParams.get("search") || "";
  const activeNotes = notes
    .filter((note) => !note.archived)
    .filter((note) => notesSearchFilter(note, searchQuery));
  const archivedNotes = notes
    .filter((note) => note.archived)
    .filter((note) => notesSearchFilter(note, searchQuery));

  function handleAddNote(newNote) {
    const newNoteData = {
      id: +new Date(),
      title: newNote.title,
      body: newNote.body,
      archived: false,
      createdAt: new Date().toISOString(),
    };

    setNotes([...notes, newNoteData]);
    toggleNoteFormDialog();
  }

  function handleOnChangeTab(tab) {
    setTab(tab);
  }

  function handleOnArchive(noteId) {
    setNotes(
      notes.map((note) => {
        if (note.id === noteId) {
          return {
            ...note,
            archived: true,
          };
        }

        return note;
      }),
    );
  }

  function handleOnActivate(noteId) {
    setNotes(
      notes.map((note) => {
        if (note.id === noteId) {
          return {
            ...note,
            archived: false,
          };
        }

        return note;
      }),
    );
  }

  function handleOnDelete(noteId) {
    setNotes(notes.filter((note) => note.id !== noteId));
  }

  function handleOnSearch(event) {
    setSearchParams({ search: event.target.value });
  }

  return (
    <>
      <section className="flex flex-col gap-4 max-w-3xl mx-auto w-full">
        <input
          type="text"
          placeholder="Cari catatan kamu . . ."
          value={searchQuery}
          onChange={handleOnSearch}
        />

        <NoteTabs
          currentTab={tab}
          activeNotesCount={activeNotes.length}
          archivedNotesCount={archivedNotes.length}
          onChangeTab={handleOnChangeTab}
        />

        <Button onClick={toggleNoteFormDialog}>
          <RiAddFill />
          Buat Catatan
        </Button>

        <Dialog open={showNoteFormDialog} onClose={toggleNoteFormDialog}>
          <NoteForm addNote={handleAddNote} />
          <Button
            variant="secondary"
            onClick={toggleNoteFormDialog}
            className="w-full"
          >
            Batal
          </Button>
        </Dialog>
      </section>

      {tab === "active" && (
        <NoteList
          notes={activeNotes}
          onArchive={handleOnArchive}
          onDelete={handleOnDelete}
        />
      )}

      {tab === "archived" && (
        <NoteList
          notes={archivedNotes}
          onDelete={handleOnDelete}
          onActivate={handleOnActivate}
        />
      )}
    </>
  );
}
