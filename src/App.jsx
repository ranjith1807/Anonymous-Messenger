import React, {useState} from 'react'
import MessageList from './components/MessageList'
import Form from './components/Form'
import './App.css'
const App = () => {
  return (
    <div className="app">
      <div className="container">
      <div className="shape1"></div>
      <div className="shape2"></div>
      <Form />
      </div>
      <MessageList/>
    </div>
  )
}

export default App