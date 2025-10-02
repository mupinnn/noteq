import { useEffect, useRef } from "react";

export function Dialog({ open, children, onClose }) {
  const dialogRef = useRef();

  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [open]);

  function handleBackdropClick(e) {
    if (e.target === dialogRef.current) {
      onClose?.();
    }
  }

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={handleBackdropClick}
      className="m-auto w-[calc(100%-2rem)] max-w-[480px] brutalism-border-accent backdrop:bg-black/35"
    >
      <div className="p-4">{children}</div>
    </dialog>
  );
}
