import { RiArrowLeftLine, RiQuestionMark } from "react-icons/ri";
import { NavLinkButton } from "../components/ui/nav-link-button";

export function NotFoundPage() {
  return (
    <section className="flex flex-col gap-4 items-center justify-center py-8 sm:py-20">
      <RiQuestionMark className="size-20" />

      <p className="font-bold text-center">
        Halaman yang kamu cari tidak ditemukan.
      </p>

      <NavLinkButton to="/">
        <RiArrowLeftLine />
        Kembali ke Beranda
      </NavLinkButton>
    </section>
  );
}
