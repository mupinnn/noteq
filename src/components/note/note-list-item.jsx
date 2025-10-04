import { Link } from "react-router-dom";
import { showFormattedDate } from "../../utils";
import { Button } from "../ui/button";
import { Dialog } from "../ui/dialog";
import { useToggle } from "../../hooks/use-toggle";

export function NoteListItem({ note, onArchive, onDelete, onActivate }) {
  const [showConfirmDeleteDialog, toggleConfirmDeleteDialog] = useToggle();

  function handleDeleteNote() {
    onDelete?.(note.id);
    toggleConfirmDeleteDialog();
  }

  function handleActivateOrArchive(e) {
    e.preventDefault();

    if (note.archived) {
      onActivate(note.id);
    } else {
      onArchive(note.id);
    }
  }

  return (
    <>
      <Link
        to={`/note/${note.id}`}
        state={{ note }}
        className="brutalism-border p-4 flex flex-col gap-4 justify-between no-underline text-black"
      >
        <div className="space-y-2 break-words">
          <h2 className="text-xl font-bold">{note.title}</h2>
          <p className="text-base">{note.body || "-"}</p>
          <p className="text-xs text-right">
            {showFormattedDate(note.createdAt)}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Button onClick={handleActivateOrArchive}>
            {note.archived ? "Aktifkan" : "Arsipkan"}
          </Button>
          <Button
            variant="danger"
            onClick={(e) => {
              e.preventDefault();
              toggleConfirmDeleteDialog();
            }}
          >
            Hapus
          </Button>
        </div>
      </Link>

      <Dialog
        open={showConfirmDeleteDialog}
        onClose={toggleConfirmDeleteDialog}
      >
        <p className="mb-4">
          Apakah kamu yakin ingin menghapus catatan{" "}
          <span className="font-bold">"{note.title}"</span>?
        </p>
        <div className="flex justify-end gap-4">
          <Button variant="secondary" onClick={toggleConfirmDeleteDialog}>
            Batal
          </Button>
          <Button variant="danger" onClick={handleDeleteNote}>
            Ya, hapus
          </Button>
        </div>
      </Dialog>
    </>
  );
}
