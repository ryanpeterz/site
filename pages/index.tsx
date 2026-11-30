import { Inter } from 'next/font/google'
import Link from 'next/link'
import { Content as Experience } from './experience'

const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  return (
    <main
      className={`flex min-h-screen flex-col items-center ${inter.className}`}
      style={{ color: 'whitesmoke' }}
    >
      {/* Starts centered (margin-top), rides up on scroll, then pins as a banner */}
      <div className="heroBanner">Liberty implies privacy.</div>
      <div className="heroSpacer" />
      <div className="siteContent">
        <Experience />
        <Link href="mailto:contact@ryanpeterz.com">contact@ryanpeterz.com</Link>
        <Link href="https://github.com/ryanpeterz/bookworm/blob/main/main.py">
          github.com/ryanpeterz
        </Link>
      </div>
    </main>
  )
}