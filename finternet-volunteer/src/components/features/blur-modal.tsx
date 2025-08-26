"use client";

import * as React from "react";
import {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
} from "../ui/dialog";

export default function BlurModal(props: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className="hover:bg-muted px-4 py-2 border rounded-xl"
        onClick={() => setOpen(true)}
      >
        Open modal
      </DialogTrigger>

      <DialogPortal>
        <DialogOverlay className="z-40 fixed inset-0 bg-black/40 backdrop-blur-md" />
        <DialogContent className="top-1/2 left-1/2 z-50 fixed bg-white/80 supports-[backdrop-filter]:bg-white/70 dark:bg-neutral-900/80 shadow-xl backdrop-blur p-8 border rounded-2xl w-[92vw] max-w-xl -translate-x-1/2 -translate-y-1/2 /* frosted card on mac/ios */">
          {props.children}
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
