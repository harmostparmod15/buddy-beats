import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DrumSequencer from './components/DrumSequencer'
import React from 'react'

function App() {

  return (
    <>
      <div className='bg-black h-[100vh] '>
        <h1 className='text-3xl font-bold'>buddy beats</h1>
       <DrumSequencer />
      </div>
    </>
  )
}

export default App
