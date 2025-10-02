import { useParams, useNavigate } from "react-router-dom";
import { RiArrowLeftLine } from "react-icons/ri";
import { getNoteById, showFormattedDate } from "../utils";
import { Button } from "../components/ui/button";

export function NoteDetailPage() {
  const params = useParams();
  const navigate = useNavigate();

  const note = getNoteById(+params.noteId);

  if (!note) {
    return <p className="font-bold text-center">Catatan tidak ditemukan.</p>;
  }

  return (
    <section className="flex flex-col gap-8">
      <header className="flex flex-col gap-2 text-center">
        <h2 className="text-3xl font-bold">{note.title}</h2>
        <p>{showFormattedDate(note.createdAt)}</p>
      </header>

      <p>{note.body}</p>

      <Button
        variant="secondary"
        className="ml-auto w-fit"
        onClick={() => navigate(-1)}
      >
        <RiArrowLeftLine />
        Kembali
      </Button>
    </section>
  );
}
