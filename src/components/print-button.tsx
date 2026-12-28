"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn btn-outline btn-sm no-print"
    >
      Print
      <Printer className="size-3.5" aria-hidden="true" />
    </button>
  );
}
