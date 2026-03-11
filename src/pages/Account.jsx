import { useEffect, useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { Link, useNavigate } from 'react-router'

function Account({currentUser, setCurrentUser}) {
  const API_URL = import.meta.env.VITE_API_URL

  const [user, setUser] = useState({})
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  
  const navigate = useNavigate()

  async function confirmChanges() {
    if ((password || confirmPassword) && (password != confirmPassword)) {
      alert("Passwords don't match")
      return
    }

    try {
      const res = await axios.patch(`${API_URL}/users/${currentUser._id}/credentials`, {currentPassword, username, email, password})
      setCurrentUser(null)
      navigate('/login')
    } catch (error) {
      console.log("Unable to update account", error)
    }
  }

  async function deleteAccount() {
    let answer = prompt("Are you sure you want to delete your account? BEWARE: This action is permanent.\nEnter your email to confirm.")
    
    if (answer == email) {
      try {
        const res = await axios.post(`${API_URL}/users/signin`, {email: answer, password: currentPassword})
        await axios.delete(`${API_URL}/users/${currentUser._id}`)
        setCurrentUser(null)
        navigate('/login')
      } catch (error) {
        console.log(error)
        alert('Unable to delete account. Please confirm that your current password was entered correctly.')
      }
    } else {
      alert("Email doesn't match.")
    }
  }

  useEffect(() => {
    async function fetchUser() {
      const res = await axios.get(`${API_URL}/users/${currentUser._id}/full`)
      setUser(res.data.data)
      setUsername(res.data.data.username)
      setEmail(res.data.data.email)
    }
    if (currentUser) {
      fetchUser()
    }
  }, [currentUser])

  return (
    <div>
      <h1 className="display-4">Account</h1>

      <Form.Group className="mb-3">
        <span style={{color: 'red'}}>* </span>
        <Form.Label>Current Password</Form.Label>
        <Form.Control type="password" placeholder="Enter your current password" required
          value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Username</Form.Label>
        <Form.Control type="text" placeholder="Enter a username" autoComplete='false'
          value={username} onChange={(e) => setUsername(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" placeholder="Enter your email" autoComplete='false'
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>New Password</Form.Label>
        <Form.Control type="password" placeholder="Enter a new password"
          value={password} onChange={(e) => setPassword(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Confirm New Password</Form.Label>
        <Form.Control type="password" placeholder="Confirm your new password"
          value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
      </Form.Group>

      <Button variant="dark" type="button" onClick={confirmChanges}>
        Make Changes
      </Button>

      <div className='mt-4'>
        <Button variant="danger" type="button" onClick={deleteAccount}>
          DELETE MY ACCOUNT
        </Button>
      </div>
    </div>
  )
}

export default Account
