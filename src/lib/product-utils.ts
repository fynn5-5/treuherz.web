import {
  Snowflake,
  Droplet,
  Bowl,
  Bed,
  Sparkle,
  Bolt,
  Paw,
} from "@/components/brand/Icons"
import type { ComponentType, SVGProps } from "react"

const iconMap: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  snowflake: Snowflake,
  droplet: Droplet,
  bowl: Bowl,
  bed: Bed,
  sparkle: Sparkle,
  bolt: Bolt,
  paw: Paw,
}

export function getProductIcon(
  name: string
): ComponentType<SVGProps<SVGSVGElement>> {
  return iconMap[name] ?? Paw
}
