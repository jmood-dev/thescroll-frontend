import axios from 'axios';
import { useEffect, useState } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import { useParams } from 'react-router'
import User from './User';

function MessageThread({ currentUser }) {
  const API_URL = import.meta.env.VITE_API_URL

  const {id} = useParams()

  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [correspondent, setCorrespondent] = useState(null)
  const [editMode, setEditMode] = useState(false)
  const [messageToEdit, setMessageToEdit] = useState(null)

  useEffect(() => {
    fetchCorrespondent()
    fetchMessages()
  }, [id])

  async function fetchCorrespondent() {
    try {
      const res = await axios.get(`${API_URL}/users/${id}`)
      setCorrespondent(res.data.data)
    } catch (error) {
      console.log("Error fetch user", error)
    }
  }
  
  async function fetchMessages() {
    try {
      const res = await axios.get(`${API_URL}/messages?correspondent=${id}`)
      setMessages(res.data.data)
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  async function sendMessage() {
    try {
      const res = await axios.post(`${API_URL}/messages`, {recipient: id, text})
      setText('')
      fetchMessages()
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  function toggleEditMode() {
    if (editMode && messageToEdit) {
      setMessageToEdit(null)
      setText('')
    }
    setEditMode(!editMode)
  }

  async function startDelete(messageId) {
    const answer = confirm("Are you sure you want to delete this message?")
    if (answer) {
      try {
        const res = await axios.delete(`${API_URL}/messages/${messageId}`)
        setEditMode(false)
        fetchMessages()
      } catch (error) {
        console.log("Couldn't delete message", error)
      }
    }
  }

  function editMessage(message) {
    if (messageToEdit && messageToEdit == message._id) {
      setMessageToEdit(null)
      setText('')
    } else {
      setMessageToEdit(message._id)
      setText(message.text)
    }
  }

  async function updateMessage() {
    try {
      const res = await axios.patch(`${API_URL}/messages/${messageToEdit}`, {text})
      setMessageToEdit(null)
      setText('')
      setEditMode(false)
      fetchMessages()
    } catch (error) {
      console.log("Error updating message", error)
    }
  }

  return (
    <>
      <Row className='mb-3' style={{textAlign: "center"}}>
        {correspondent && (<User user={correspondent} />)}
      </Row>
      <Row>
        {messages.map(message => (
          message.sender._id == currentUser._id ? 
            <>
              <Col xs={2}></Col>
              <Col xs={10} style={{textAlign: "right"}}>
                {editMode && (
                  <>
                    <Button variant={messageToEdit && messageToEdit == message._id ? 'outline-warning me-2' : "warning me-2"} onClick={() => editMessage(message)}>🖋️</Button>
                    <Button variant="danger me-2" onClick={() => startDelete(message._id)}>🗑️</Button>
                  </>
                )}
                <Card
                  bg={messageToEdit && messageToEdit == message._id ? 'warning' : 'primary'}
                  text='white'
                  className='mt-1'
                  style={{border: "none", padding: "0.3em", display: "inline-block", textAlign: "right"}}
                >
                  <Card.Title style={{fontSize: "1rem"}}>{message.text}</Card.Title>
                  <Card.Text style={{fontSize: "0.75rem"}}>
                    {new Intl.DateTimeFormat("en-US", { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date(message.updatedAt))}
                  </Card.Text>
                </Card>
              </Col>
            </>
          : 
          <>
            <Col xs={10}>
              <Card
                bg='light'
                text='dark'
                className='mt-1'
                style={{border: "none", padding: "0.3em", display: "inline-block"}}
              >
                <Card.Title style={{fontSize: "1rem"}}>{message.text}</Card.Title>
                <Card.Text style={{fontSize: "0.75rem"}}>
                  {new Intl.DateTimeFormat("en-US", { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date(message.updatedAt))}
                </Card.Text>
              </Card>
            </Col>
            <Col xs={2}></Col>
          </>
        ))}
      </Row>
      <Row>
        <Form>
          <Form.Group className="mt-3 mb-1">
            <Form.Control as="textarea" rows={3} style={messageToEdit ? {backgroundColor: "#FFF6D6"} : {}} value={text} onChange={(e) => setText(e.target.value)} />
          </Form.Group>
          <Button className='mt-1' onClick={messageToEdit ? updateMessage : sendMessage} variant={messageToEdit ? "success" : "primary"}>{messageToEdit ? "Update" : "Send"}</Button>
          <Button className='mt-1 ms-2' onClick={toggleEditMode} variant={editMode ? "outline-warning" : "warning"}>{editMode ? "Editing" : "Edit"}</Button>
        </Form>
      </Row>
    </>
  );
}

export default MessageThread;
