import React from 'react'
import { createRoot } from 'react-dom/client'
import TrainListPage from './pages/TrainListPage'
import './styles/train-list.css'

const rootEl = document.getElementById('root') as HTMLElement
createRoot(rootEl).render(
  <React.StrictMode>
    <TrainListPage />
  </React.StrictMode>
)
