import type { RefObject } from "react";
import controls from "./LightboxControls.module.css";

type LightboxCloseButtonProps = {
  onClose: () => void;
  closeRef?: RefObject<HTMLButtonElement | null>;
  className?: string;
};

export function LightboxCloseButton({
  onClose,
  closeRef,
  className,
}: LightboxCloseButtonProps) {
  return (
    <button
      ref={closeRef}
      type="button"
      className={[controls.close, controls.viewportClose, className]
        .filter(Boolean)
        .join(" ")}
      onClick={onClose}
    >
      Close
    </button>
  );
}