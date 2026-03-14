import { useEffect, useState } from 'react'
import { Container, Row, Col, Nav } from 'react-bootstrap'

import axios from 'axios'
import { NavLink, Outlet } from 'react-router'

function Messages({currentUser}) {
  const API_URL = import.meta.env.VITE_API_URL

  const [correspondents, setCorrespondents] = useState([])

  useEffect(() => {
    fetchMessages()
  }, [])

  async function fetchMessages() {
    try {
      const res = await axios.get(`${API_URL}/messages`)
      const newCorrespondents = []
      res.data.data.map(message => {
        let correspondent = message.sender._id != currentUser._id ? message.sender : message.recipient
        if (!newCorrespondents.some(c => c._id == correspondent._id)) {
          newCorrespondents.push(correspondent)
        }
      })
      setCorrespondents(newCorrespondents)
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  return (
    <div>
      <h1 className="display-4">Messages</h1>
      <Container>
        {correspondents.length > 0 ? (
          <Row>
            <Col id="correspondentsColumn" sm={4}>
              <Nav className="mt-2 flex-column" variant="tabs" defaultActiveKey="/">
                {correspondents.map(correspondent => (
                  <Nav.Item>
                    <Nav.Link as={NavLink} to={"/messages/" + correspondent._id}>{correspondent.displayName}</Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>
            </Col>
            <Col id="messageContentColumn" sm={8}>
              <Outlet />
            </Col>
          </Row>
        ) : (
          <p>No messages yet.</p>
        )}
      </Container>
    </div>
  )
}

export default Messages
