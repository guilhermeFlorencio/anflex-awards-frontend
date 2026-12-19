import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from '@/pages/Home'
import { HostPage } from '@/pages/HostPage'
import { PlayerPage } from '@/pages/PlayerPage'
import { QuizEditorPage } from '@/pages/QuizEditorPage'
import { QuizzesPage } from '@/pages/QuizzesPage'
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/700.css'
import '@/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apresentador/:code" element={<HostPage />} />
        <Route path="/jogar/:code" element={<PlayerPage />} />
        <Route path="/perguntas" element={<QuizzesPage />} />
        <Route path="/perguntas/:id" element={<QuizEditorPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
