import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './demo.css'
import InferenceMonitor from './components/sections/InferenceMonitor'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="demo">
      <header>
        <a className="name" href="/">Cyril Jacob</a>
        <a href="/#demo">Back to my projects</a>
      </header>
      <h1>Object detection in your browser</h1>
      <p className="lead">
        Point your camera at something, or use the sample photo. The model runs on your own device, so no picture leaves
        it. Switch between the two model sizes to compare their speed.
      </p>
      <InferenceMonitor />
    </main>
  </StrictMode>,
)
