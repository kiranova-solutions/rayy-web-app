import Image from "next/image"
import Link from "next/link"

export const Nav = () => {
    return (
        <nav className="flex items-center justify-between py-4 max-w-5xl mx-auto px-4 md:px-0">
        <div className="flex items-center gap-2">
          <Image src="/rayy-logo.png" alt="Rayy" width={32} height={32} />
          <span className="font-semibold text-xl text-gray-900">Rayy</span>
        </div>
        <div className="flex items-center gap-8">
          <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
            Home
          </Link>
          <Link href="/privacy-policy" className="text-gray-600 hover:text-gray-900 transition-colors">
            Privacy Policy
          </Link>
        </div>
      </nav>
    )
}