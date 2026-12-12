"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { FC, MouseEvent, useState } from "react";

type LightboxImageProps = { src: string; alt: string; className?: string };

export const LightboxImage: FC<LightboxImageProps> = ({ src, alt, className }) => {
  const [open, setOpen] = useState(false);
  const stopPropagation = (event: MouseEvent) => event.stopPropagation();

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} src={src} onClick={() => setOpen(true)} className={className ? `${className} cursor-zoom-in` : "cursor-zoom-in"} />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onClick={() => setOpen(false)}
          className="flex h-screen w-screen max-w-none items-center justify-center rounded-none border-0 bg-black/95 p-0 ring-0 sm:max-w-none"
        >
          <DialogTitle className="sr-only">{alt}</DialogTitle>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} onClick={stopPropagation} className="max-h-[85vh] max-w-[92vw] animate-in object-contain duration-200 fade-in" />
        </DialogContent>
      </Dialog>
    </>
  );
};