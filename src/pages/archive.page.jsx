import { NoteList } from "../components/note/note-list";
import { Skeleton } from "../components/ui/skeleton";
import { useAsync } from "../hooks/use-async";
import { getArchivedNotes } from "../libs/api.lib";

export function ArchivePage() {
  const { data, error, loading } = useAsync(getArchivedNotes, {
    initialData: [],
  });

  if (loading) {
    return <Skeleton className="h-40" />;
  }

  if (error) {
    return (
      <p className="text-center">
        Terjadi kesalahan. Harap muat ulang halaman ini.
      </p>
    );
  }

  return (
    <NoteList
      notes={data}
      emptyMessageProps={{
        title: "Belum ada arsip catatan.",
        description:
          "Tambahkan arsip dengan menekan tombol 'arsipkan' pada tiap catatan.",
      }}
    />
  );
}
