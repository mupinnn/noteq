import { NoteList } from "../components/note/note-list";

export function ArchivePage() {
  return (
    <NoteList
      type="archived"
      emptyMessageProps={{
        title: "Belum ada arsip catatan.",
        description:
          "Tambahkan arsip dengan menekan tombol 'arsipkan' pada tiap catatan.",
      }}
    />
  );
}
