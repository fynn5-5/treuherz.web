import { Hero } from "@/components/sections/Hero"
import { TrustBar } from "@/components/sections/TrustBar"
import { Bestseller } from "@/components/sections/Bestseller"
import { Products } from "@/components/sections/Products"
import { Story } from "@/components/sections/Story"
import { Reviews } from "@/components/sections/Reviews"
import { Newsletter } from "@/components/sections/Newsletter"

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Bestseller />
      <Products />
      <Story />
      <Reviews />
      <Newsletter />
    </>
  )
}
