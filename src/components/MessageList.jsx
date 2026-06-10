import React, { useState, useEffect } from 'react'
import axios from 'axios'
const MessageList = () => {
  const [messages, setMessage] = useState([])


  useEffect(() => {
    axios.get('https://anonymousmessage-fdea3-default-rtdb.asia-southeast1.firebasedatabase.app/ranjithmessages.json')
      .then(response => {
        let messageList = [];
        for (let messageId in response.data) {
          messageList.push(response.data[messageId])
        }
        messageList.reverse();
        let displayMessage = messageList.slice(0, 5);
        setMessage(displayMessage)
      })
  }, [])

  return (
    <div className="message-container">
      {messages.length > 0 && messages.map(message => {

        return (
          <div className='message-card'>
            <div className="user-name">{message.name}</div>
            <div className="user-message">{message.message}</div>

          </div>
        )
      })}
    </div>
  )
}

export default MessageList