import { RiAddFill } from "react-icons/ri";
import { NoteList } from "../components/note/note-list";
import { Button } from "../components/ui/button";

export function HomePage() {
  return (
    <section className="flex flex-col gap-4">
      <Button variant="secondary" className="w-fit">
        <RiAddFill />
        Buat Catatan
      </Button>

      <NoteList
        type="active"
        emptyMessageProps={{
          title: "Belum ada catatan",
          description: "Tambahkan catatan baru dengan menekan tombol di atas.",
        }}
      />
    </section>
  );
}
