import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import HomePage from './pages/HomePage'
import ListPage from './pages/ListPage'
import SpacePage from './pages/SpacePage'
import ConfirmationPage from './pages/ConfirmationPage'
import ReservationPage from './pages/ReservationPage'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reunions" element={<ListPage />} />
        <Route path="/espaces/:slug" element={<SpacePage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
      </Routes>
    </BrowserRouter>
  )
}
