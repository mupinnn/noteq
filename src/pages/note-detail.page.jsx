import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { RiArrowLeftLine } from "react-icons/ri";
import { NavLinkButton } from "../components/ui/nav-link-button";
import { Skeleton } from "../components/ui/skeleton";
import { useAsync } from "../hooks/use-async";
import { showFormattedDate } from "../libs/utils.lib";
import { getNote } from "../libs/api.lib";

export function NoteDetailPage() {
  const params = useParams();
  const { data, error, loading } = useAsync(
    useCallback(() => getNote(params.noteId), [params.noteId]),
    { initialData: {} },
  );

  if (loading) {
    return <Skeleton className="h-40" />;
  }

  if (error)
    return (
      <p className="text-center">
        Terjadi kesalahan. Catatan yang kamu tuju tidak ada atau sudah dihapus.
        Harap muat ulang halaman ini
      </p>
    );

  return (
    <section className="flex flex-col gap-8">
      <header className="flex flex-col gap-2 text-center">
        <h2 className="text-3xl font-bold">{data.title}</h2>
        <p>{showFormattedDate(data.createdAt)}</p>
      </header>

      <p>{data.body}</p>

      <NavLinkButton
        to={data?.archived ? "/archive" : "/"}
        variant="secondary"
        className="ml-auto w-fit"
      >
        <RiArrowLeftLine />
        Kembali
      </NavLinkButton>
    </section>
  );
}
