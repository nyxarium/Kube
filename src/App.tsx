import { useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FlipDemo from './components/FlipDemo'
import ProblemSolution from './components/ProblemSolution'
import HowItWorks from './components/HowItWorks'
import Specs from './components/Specs'
import Compare from './components/Compare'
import Roadmap from './components/Roadmap'
import SDGs from './components/SDGs'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import PreOrderModal from './components/PreOrderModal'

export default function App() {
  const [modal, setModal] = useState({ open: false, student: true })
  const openModal = (student = true) => setModal({ open: true, student })

  return (
    <>
      <Navbar onPreOrder={() => openModal(true)} />
      <main>
        <Hero onPreOrder={() => openModal(true)} />
        <FlipDemo />
        <ProblemSolution />
        <HowItWorks />
        <Specs />
        <Compare />
        <Roadmap />
        <SDGs />
        <Pricing onPreOrder={openModal} />
        <FAQ />
      </main>
      <Footer />
      <PreOrderModal open={modal.open} student={modal.student} onClose={() => setModal((m) => ({ ...m, open: false }))} />
      <Analytics />
    </>
  )
}
