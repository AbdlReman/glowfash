"use client";

import { useEffect, type ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import { Cross } from "@/components/icons";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  overlayClassName?: string;
}

function Modal({ open, onClose, children, className, overlayClassName }: ModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={cn( "fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-darker/60 backdrop-blur-xs animate-fadeIn", className )} role="presentation">
      <div className={cn("absolute inset-0", overlayClassName)} onClick={onClose} aria-hidden="true"/>
      {children}
    </div>
  );
}

interface ModalContentProps {
  children: ReactNode;
  className?: string;
  maxWidthClassName?: string;
}

function ModalContent({
  children,
  className,
  maxWidthClassName = "max-w-[520px]",
}: ModalContentProps) {
  return (
    <div role="dialog" aria-modal="true" className={cn( "relative z-10 flex w-full flex-col overflow-hidden bg-white shadow-2xl", maxWidthClassName, className )}>
      {children}
    </div>
  );
}

interface ModalCloseButtonProps {
  onClose: () => void;
  className?: string;
}

function ModalCloseButton({ onClose, className }: ModalCloseButtonProps) {
  return (
    <button type="button" onClick={onClose} aria-label="Close modal" className={cn( "absolute top-3 right-3 z-20 flex size-8 items-center justify-center rounded-full bg-white text-darker shadow-md transition-colors hover:bg-white cursor-pointer", className )}>
      <Cross className="size-3.5 fill-current" />
    </button>
  );
}

interface ModalHeaderImageProps {
  src: StaticImageData | string;
  alt: string;
  title: string;
  onClose: () => void;
  className?: string;
  headingClassName?: string;
  imageClassName?: string;
}

function ModalHeaderImage({
  src,
  alt,
  title,
  onClose,
  className,
  headingClassName,
  imageClassName,
}: ModalHeaderImageProps) {
  return (
    <div className={cn("relative h-40 sm:h-50 shrink-0 overflow-hidden bg-darker", className)}>
      <Image src={src} fill alt={alt} className={cn("object-cover object-center", imageClassName)}/>
      <ModalCloseButton onClose={onClose} />
      <h2 className={cn("absolute bottom-5 left-6 font-serif text-2xl font-semibold text-darker uppercase tracking-wide sm:text-[1.75rem]", headingClassName)}>
        {title}
      </h2>
    </div>
  );
}

interface ModalBodyProps {
  children: ReactNode;
  className?: string;
}

function ModalBody({ children, className }: ModalBodyProps) {
  return (
    <div className={cn("flex flex-col gap-5 p-6 text-start sm:p-8", className)}>
      {children}
    </div>
  );
}

export {
  Modal,
  ModalContent,
  ModalCloseButton,
  ModalHeaderImage,
  ModalBody,
};
