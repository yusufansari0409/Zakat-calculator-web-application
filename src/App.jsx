import { useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Cash from "./pages/Cash"
import Gold from "./pages/Gold"
import Silver from "./pages/Silver"
import NavBar from "./components/NavBar"
import Home from "./pages/Home"

function App() {

  const [amount, setAmount] = useState([])
  const [gold, setGold] = useState([])
  const [silver, setSilver] = useState([])


  return (
    <>
      <BrowserRouter>

        <NavBar cash={amount} gold={gold} silver={silver} />

        <Routes>

          <Route path="/" element={
            <Home cash={amount} gold={gold} silver={silver} />
          } />

          <Route path="/cash" element={
            <Cash amount={amount} setAmount={setAmount} />
          } />

          <Route path="/gold" element={
            <Gold gold={gold} setGold={setGold} />
          } />

          <Route path="/silver" element={
            <Silver silver={silver} setSilver={setSilver} />
          } />

        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App