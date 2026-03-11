import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { useNavigate } from 'react-router'

function Login({setCurrentUser}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  async function loginUser() {
    try {
      const API_URL = import.meta.env.VITE_API_URL
      const res = await axios.post(`${API_URL}/users/signin`, {email, password})
      const { displayName } = res.data.user
      setCurrentUser(res.data.user)

      //Alert
      console.log(res.data)
      alert('Welcome, ' + displayName + '!')
      
      // Rest
      setEmail('')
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
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Enter your email" autoComplete='false'
            value={email} onChange={(e) => setEmail(e.target.value)} />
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
