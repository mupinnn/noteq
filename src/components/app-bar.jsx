import { RiEarthLine, RiSunLine } from "react-icons/ri";
import { Button } from "./ui/button";

export function AppBar() {
  return (
    <header className="bg-amber-600 brutalism-border p-4 flex items-center justify-between gap-4">
      <h1 className="font-sans text-2xl  font-bold">NoteQ</h1>

      <div className="flex items-center gap-4">
        <Button variant="secondary">
          <RiEarthLine />
          (EN)
        </Button>
        <Button variant="secondary">
          <RiSunLine />
        </Button>
      </div>
    </header>
  );
}
