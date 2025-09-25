import { cn } from "../../utils/cn"
import { AlertCircle, CheckCircle2 } from "lucide-react"

const alertVariants = {
  default: "bg-surface text-foreground",
  destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"
}

export function Alert({ className, variant = "default", children, ...props }) {
  return (
    <div
      className={cn(
        "relative w-full rounded-lg border p-4",
        alertVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function AlertDescription({ className, children, ...props }) {
  return (
    <div className={cn("text-sm [&_p]:leading-relaxed", className)} {...props}>
      {children}
    </div>
  )
}