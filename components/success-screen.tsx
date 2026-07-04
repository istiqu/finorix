import { CheckCircle2 } from "lucide-react"
import { CopyButton } from "@/components/copy-button"

export function SuccessScreen({ orderId }: { orderId: string }) {
  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center shadow-2xl">
        <div className="flex size-14 items-center justify-center rounded-full bg-accent">
          <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
        </div>

        <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight text-card-foreground">
          Thank you for purchasing
        </h1>

        <div className="mt-8 w-full rounded-xl border border-border bg-secondary/40 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 text-left">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Order ID
              </p>
              <p className="truncate font-mono text-lg font-semibold text-card-foreground">
                {orderId}
              </p>
            </div>
            <CopyButton value={orderId} label="Copy" />
          </div>
        </div>

        <p className="mt-6 text-pretty text-sm leading-relaxed text-muted-foreground">
          Copy the Order ID or take a screenshot and contact with the reseller.
        </p>
      </div>

      <p className="mt-8 text-center text-xs text-muted-foreground">
        {"\u00A9"} 2026 Finorix — All rights reserved
      </p>
    </div>
  )
}
