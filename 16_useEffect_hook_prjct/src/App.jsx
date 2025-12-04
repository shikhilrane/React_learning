import { useState } from 'react'

import './App.css'
import LoggerComponent from './components/LoggerComponent'
import TimerComponent from './components/TimerComponent'
import DataFetcher from './components/DataFetcher'
import ResizeComponent from './components/ResizeComponent'
import MultiEffectComponent from './components/MultiEffectComponent'

function App() {

  return (
    <div>
      <LoggerComponent />
      <TimerComponent />
      <DataFetcher />
      <ResizeComponent/>
      <MultiEffectComponent/>
    </div>
  )
}

export default App