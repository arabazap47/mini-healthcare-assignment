import { useState } from 'react'
import './App.css'
import Form from "./Form";
import ChatBot from "./ChatBot";

function App() {

  return (
 <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Jarurat Care - Healthcare Support</h1>
      <Form />
      <ChatBot />
    </div>
  )
}

export default App
