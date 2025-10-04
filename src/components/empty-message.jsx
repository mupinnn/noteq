import { RiBox3Line } from "react-icons/ri";

export function EmptyMessage({ title, description }) {
  return (
    <section className="w-full flex flex-col gap-4 items-center justify-center py-8 sm:py-20">
      <RiBox3Line className="size-20" />

      <p className="font-bold text-center">{title}</p>
      {description && <p className="text-center">{description}</p>}
    </section>
  );
}
