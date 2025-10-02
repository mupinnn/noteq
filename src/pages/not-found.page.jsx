import { useNavigate } from "react-router-dom";
import { RiArrowLeftLine } from "react-icons/ri";
import { Button } from "../components/ui/button";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col gap-4 items-center">
      <p className="font-bold text-center">
        Halaman yang kamu cari tidak ditemukan.
      </p>

      <Button
        variant="secondary"
        onClick={() => navigate("/")}
        className="w-fit"
      >
        <RiArrowLeftLine />
        Kembali ke Beranda
      </Button>
    </section>
  );
}
