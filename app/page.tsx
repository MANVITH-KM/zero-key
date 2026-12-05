import { About } from '@/components/zk/about'
import { Activity } from '@/components/zk/activity'
import { Backdrop } from '@/components/zk/backdrop'
import { Biometrics } from '@/components/zk/biometrics'
import { CommandCenter } from '@/components/zk/command-center'
import { Footer } from '@/components/zk/footer'
import { Hero } from '@/components/zk/hero'
import { Nav } from '@/components/zk/nav'
import { PortalIntro } from '@/components/zk/portal-intro'
import { Vault } from '@/components/zk/vault'
import { ZeroAI } from '@/components/zk/zero-ai'

export default function Page() {
  return (
    <>
      <PortalIntro />
      <Backdrop />
      <Nav />
      <main className="relative">
        <Hero />
        <Biometrics />
        <CommandCenter />
        <Vault />
        <Activity />
        <About />
      </main>
      <Footer />
      <ZeroAI />
    </>
  )
}
