import { Button } from "@/components/ui/button"
import { Star, Calendar, Shield, Users } from "lucide-react"
import Image from "next/image"
import { Nav } from "@/components/nav"

export default function Hero() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      <main className="relative overflow-hidden max-h-[calc(100vh-64px)] p-4 md:p-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lq4NsOep3vgPoI5Mq67kecso3dwGKh.png')`,
          }}
        />

        {/* Content Overlay */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Main Headline */}
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-extrabold text-white drop-shadow-md">
                  Personal Care
                  <span className="text-white/90 block">Made Simple</span>
                </h1>

                <p className="text-xl font-medium text-white/90 leading-relaxed drop-shadow-md">
                  Book appointments instantly with top beauty professionals. Simple, fast, and secure.
                </p>
              </div>

              {/* CTA Button */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-white hover:bg-white text-black px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 ring-2 ring-gray-200"
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Image src="/google.png" alt="Google Play" width={24} height={24} />
                  </div>
                    <div className="text-sm font-semibold">Google Play</div>
                </Button>

                <Button
                  size="lg"
                  className="bg-white hover:bg-white text-black px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 ring-2 ring-gray-200"
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Image src="/apple.png" alt="App Store" width={24} height={24} />
                  </div>
                    <div className="text-sm font-semibold">App Store</div>
                </Button>
              </div>

              {/* Simple Trust Indicator */}
              <div className="flex items-center gap-2 pt-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-white text-white drop-shadow-sm" />
                  ))}
                </div>
                <span className="text-sm text-white/90 drop-shadow-sm">Trusted by 500+ users</span>
              </div>
            </div>

            {/* Right side - empty to let background image show */}
            <div className="hidden lg:block"></div>
          </div>
        </div>
      </main>

    </div>
  )
}
