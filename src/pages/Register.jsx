import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { useNavigate } from 'react-router'

function Register({setCurrentUser}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [username, setUsername] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [job, setJob] = useState('')
  const [location, setLocation] = useState('')
  const [link, setLink] = useState('')
  const [profileImage, setProfileImage] = useState(null)
  const [headerImage, setHeaderImage] = useState(null)

  const navigate = useNavigate()

  async function registerUser(event) {
    try {
      if (password != confirmPassword) {
        alert("Passwords don't match!")
        return
      }

      if (displayName == "" || username == "" || email == "" || password == "" || confirmPassword == "") {
        alert("Please enter all required fields")
        return
      }

      const API_URL = import.meta.env.VITE_API_URL
      
      const formData = new FormData()
      formData.append("username", username)
      formData.append("email", email)
      formData.append("password", password)
      formData.append("displayName", displayName)
      if (bio) formData.append("bio", bio)
      if (job) formData.append("job", job)
      if (location) formData.append("location", location)
      if (link) formData.append("link", link)
      if (profileImage) formData.append("profileImg", profileImage)
      if (headerImage) formData.append("headerImg", headerImage)
      const res = await axios.post(`${API_URL}/users/signup`, formData)

      //Naviage to login page
      navigate('/login')
    } catch (error) {
      alert('Something went wrong')
      console.log('Something went wrong', error)
    }
  }

  return (
    <div>
      <h1 className="display-4">Register</h1>
      <Form>
        <Form.Group className="mb-3">
          <span style={{color: 'red'}}>* </span>
          <Form.Label>Display Name</Form.Label>
          <Form.Control type="text" placeholder="Enter a display name" autoComplete='false' required
            value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <span style={{color: 'red'}}>* </span>
          <Form.Label>Username</Form.Label>
          <Form.Control type="text" placeholder="Enter a username" autoComplete='false' required
            value={username} onChange={(e) => setUsername(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <span style={{color: 'red'}}>* </span>
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Enter your email" autoComplete='false' required
            value={email} onChange={(e) => setEmail(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <span style={{color: 'red'}}>* </span>
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Enter a password" required
            value={password} onChange={(e) => setPassword(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <span style={{color: 'red'}}>* </span>
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control type="password" placeholder="Confirm your password" required
            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </Form.Group>

        <Form.Group controlId="formFile" className="mb-3">
          <Form.Label>Profile Picture</Form.Label>
          <Form.Control type="file" onChange={e => setProfileImage(e.target.files[0])} />
        </Form.Group>
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Label>Header Image</Form.Label>
          <Form.Control type="file" onChange={e => setHeaderImage(e.target.files[0])} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Bio</Form.Label>
          <Form.Control type="text" placeholder="Enter a short biography" autoComplete='false'
            value={bio} onChange={(e) => setBio(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Job</Form.Label>
          <Form.Control type="text" placeholder="What is your occupation?" autoComplete='false'
            value={job} onChange={(e) => setJob(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Location</Form.Label>
          <Form.Control type="text" placeholder="Where are you?" autoComplete='false'
            value={location} onChange={(e) => setLocation(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Link</Form.Label>
          <Form.Control type="text" placeholder="Do you have a webpage to share?" autoComplete='false'
            value={link} onChange={(e) => setLink(e.target.value)} />
        </Form.Group>

        <Button variant="dark" type="button" onClick={registerUser}>
          Register
        </Button>
      </Form>
    </div>
  )
}

export default Register
