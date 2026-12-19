import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { motion, useIsPresent } from "motion/react";

import type { MouseEvent } from "react";
import type { ModalProps } from "@/modal/types";

import { styles } from "@/util";
import useModal from "@/modal/hooks/useModal";

export default function Modal({ children, className, style, ...props }: ModalProps) {
  const isPresent = useIsPresent();
  const backdropRef = useRef<HTMLDivElement>(null);
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const { pop, modalBackgroundColor, modalBackdropColor, modalBackdropClassName } = useModal();

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || !isPresent) return;
    event.stopPropagation();
    pop();
  };

  const backdropStyles = styles({
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    display: "flex",
    justifyContent: "center",
    outline: "none",
    backgroundColor: modalBackdropColor,
    pointerEvents: isPresent ? "auto" : "none",
  });

  useEffect(() => {
    setContainer(document.body);
  }, []);

  useEffect(() => {
    const backdrop = backdropRef.current;
    if (backdrop && !backdrop.contains(document.activeElement)) {
      backdrop.focus();
    }
  }, [container]);

  if (!container) return null;

  return createPortal(
    <motion.div
      ref={backdropRef}
      tabIndex={-1}
      style={backdropStyles.style}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.1 }}
      onClick={handleBackdropClick}
      className={styles("sencorp-modal-backdrop", modalBackdropClassName).className}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.1, ease: "easeOut" }}
        {...props}
        className={styles("sencorp-modal-content", className).className}
        style={{ height: "fit-content", backgroundColor: modalBackgroundColor, ...style }}
      >
        {children}
      </motion.div>
    </motion.div>,
    container,
  );
}
