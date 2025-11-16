"use client"

import { site } from "@/data/site"

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
        <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
          <div className="flex flex-col gap-1">
            <span>GST: {site.gst}</span>
            <span>Hours: {site.hours}</span>
          </div>
          <div className="text-xs">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
