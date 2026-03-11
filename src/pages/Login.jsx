import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { useNavigate } from 'react-router'

function Login({setCurrentUser}) {
  const [credential, setCredential] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  async function loginUser() {
    try {
      const API_URL = import.meta.env.VITE_API_URL
      const res = await axios.post(`${API_URL}/users/signin`, {email: credential, username: credential, password})
      const { displayName } = res.data.user
      setCurrentUser(res.data.user)

      //Alert
      console.log(res.data)
      alert('Welcome, ' + displayName + '!')
      
      // Reset
      setCredential('')
      setPassword('')

      //Naviage to root route
      navigate('/')
    } catch (error) {
      //console.log({...error})
      if (error.response.status == 401) {
        alert('Invalid credentials')
        return
      }
      alert('Something went wrong')
      console.log('Something went wrong', error)
    }
  }

  return (
    <div>
      <h1 className="display-4">Login</h1>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Username/Email</Form.Label>
          <Form.Control type="text" placeholder="Enter username or email" autoComplete='false'
            value={credential} onChange={(e) => setCredential(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Enter your password" 
            value={password} onChange={(e) => setPassword(e.target.value)} />
        </Form.Group>
        <Button variant="dark" type="button" onClick={loginUser}>
          Login
        </Button>
      </Form>
    </div>
  )
}

export default Login
