import { cn } from "../../libs/utils.lib";

export function Skeleton({ className }) {
  return (
    <div
      className={cn("animate-pulse bg-gray-200 w-full rounded-lg", className)}
    />
  );
}
