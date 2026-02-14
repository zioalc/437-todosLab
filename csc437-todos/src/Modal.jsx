import { useRef } from "react";

function Modal({ headerLabel, isOpen, onCloseRequested, children }) {
  const dialogRef = useRef(null);

  if (!isOpen) {
    return null;
  }

  function handleOverlayClick(event) {
    if (dialogRef.current && !dialogRef.current.contains(event.target)) {
      onCloseRequested();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={handleOverlayClick}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md rounded bg-white p-4 shadow-lg"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{headerLabel}</h2>
          <button type="button" aria-label="Close" onClick={onCloseRequested}>
            X
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
