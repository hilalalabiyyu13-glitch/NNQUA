import React from 'react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4">Vite + React + Bun + shadcn Boilerplate</h1>
        <Input placeholder="Your email" />
        <div className="mt-4 flex justify-end">
          <Button>Get Started</Button>
        </div>
      </div>
    </div>
  )
}
