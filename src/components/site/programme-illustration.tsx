import { claudeProgrammeImages } from "@/lib/claude-programme-images"

export function ProgrammeIllustration({ name, priority = false, className = "" }: {
  name: keyof typeof claudeProgrammeImages
  priority?: boolean
  className?: string
}) {
  const image = claudeProgrammeImages[name]
  return (
    <figure className={`overflow-hidden border border-border ${className}`}>
      <img src={image.src} alt={image.alt} width={1200} height={630}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}
        decoding="async" className="block h-auto w-full" />
      <figcaption className="border-t border-border bg-background px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">
        {image.caption}
      </figcaption>
    </figure>
  )
}
