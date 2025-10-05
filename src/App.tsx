import { Route, Routes } from "react-router-dom"
import Functional from "./Pages/Functional"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Functional />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </>
  )
}

export default App
