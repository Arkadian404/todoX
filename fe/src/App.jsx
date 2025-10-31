import { Toaster } from "sonner"
import Homepage from "./pages/HomePage.jsx"
import NotFound from "./pages/NotFound.jsx"
import { BrowserRouter, Routes, Route } from "react-router"

function App() {
  return (
    <>
      <Toaster richColors />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
