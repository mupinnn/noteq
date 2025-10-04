import { useSearchParams } from "react-router-dom";
import { EmptyMessage } from "../empty-message";

export function NoteList({ emptyMessageProps }) {
  const [search, setSearchParams] = useSearchParams();

  const searchQuery = search.get("search") || "";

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

      <EmptyMessage {...emptyMessageProps} />
    </div>
  );
}
