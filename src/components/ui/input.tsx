import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-text-primary placeholder:text-text-secondary selection:bg-accent-healthy selection:text-dark-bg-primary bg-dark-bg-secondary border-border-dark h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base text-text-primary shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium hover:bg-dark-bg-primary disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-accent-interaction focus-visible:ring-accent-interaction/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-accent-recycle/20 aria-invalid:border-accent-recycle",
        className
      )}
      {...props}
    />
  )
}

export { Input }
