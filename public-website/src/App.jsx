
import { useState } from 'react'

import {
  Header,
  Footer,
  Button,
  Input,
  Modal
} from '../../shared-ui/src'

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState('')

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen flex flex-col">

      <Header logo="AIRvault" links={links} />

      <main className="flex-1 max-w-7xl mx-auto w-full p-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          Welcome to AIRvault
        </h1>

        <div className="max-w-md space-y-5">
          <Input
            label="Full Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Button
            label="Open Modal"
            onClick={() => setIsOpen(true)}
          />

          <Modal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Welcome to AIRvault"
          >
            <p>Hello {name || 'User'}!</p>
            <Button
              label="Close"
              onClick={() => setIsOpen(false)}
            />
          </Modal>
        </div>
      </main>

      <a
        href="tel:+61000000000"
        className="fixed bottom-6 right-6 bg-blue-600 text-white px-5 py-3 rounded-full shadow-lg z-40"
      >
        Call Us
      </a>

      <Footer brand="AIRvault" />

    </div>
  )
}

export default App
