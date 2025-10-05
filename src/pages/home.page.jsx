import { RiAddFill } from "react-icons/ri";
import { NoteList } from "../components/note/note-list";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";
import { useAsync } from "../hooks/use-async";
import { getActiveNotes } from "../libs/api.lib";

export function HomePage() {
  const { data, error, loading } = useAsync(getActiveNotes, {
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
    <section className="flex flex-col gap-4">
      <Button variant="secondary" className="w-fit">
        <RiAddFill />
        Buat Catatan
      </Button>

      <NoteList
        notes={data}
        emptyMessageProps={{
          title: "Belum ada catatan",
          description: "Tambahkan catatan baru dengan menekan tombol di atas.",
        }}
      />
    </section>
  );
}
