import { useEffect, useState } from 'react'
import { Form, Button, Image } from 'react-bootstrap'

import axios from 'axios'
import { useNavigate } from 'react-router'

function Profile({currentUser}) {
  const API_URL = import.meta.env.VITE_API_URL

  const [user, setUser] = useState({})

  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [job, setJob] = useState('')
  const [location, setLocation] = useState('')
  const [link, setLink] = useState('')
  const [profileImagePath, setProfileImagePath] = useState('')
  const [headerImagePath, setHeaderImagePath] = useState('')

  const [profileImage, setProfileImage] = useState(null)
  const [headerImage, setHeaderImage] = useState(null)

  const navigate = useNavigate()

  async function fetchUser() {
    const res = await axios.get(`${API_URL}/users/${currentUser._id}`)
    const retrievedUser = res.data.data
    setDisplayName(retrievedUser.displayName)
    setBio(retrievedUser.bio)
    setJob(retrievedUser.job)
    setLocation(retrievedUser.location)
    setLink(retrievedUser.link)
    setProfileImagePath(retrievedUser.profileImg)
    setHeaderImagePath(retrievedUser.headerImg)
    setUser(retrievedUser)
  }

  function removeHeaderImage() {
    setHeaderImagePath(null)
  }

  function removeProfileImage() {
    setProfileImagePath(null)
  }

  async function save() {
    const formData = new FormData()
    formData.append("displayName", displayName)
    if (bio) formData.append("bio", bio)
    if (job) formData.append("job", job)
    if (location) formData.append("location", location)
    if (link) formData.append("link", link)
    if (profileImage) formData.append("profileImg", profileImage)
    if (headerImage) formData.append("headerImg", headerImage)
    const res = await axios.patch(`${API_URL}/users/${currentUser._id}`, formData)

    navigate("/profile/" + currentUser._id)
  }

  useEffect(() => {
    fetchUser()
  }, [])

  useEffect(() => {
    fetchUser()
  }, [currentUser])

  return (
    <Form>
      <Form.Group className="mb-3">
        <span style={{color: 'red'}}>* </span>
        <Form.Label>Display Name</Form.Label>
        <Form.Control type="text" placeholder="Enter a display name" autoComplete='false' required
          value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
      </Form.Group>

      {headerImagePath ? (
        <div style={{display: "inline-block"}}>
          <Image src={headerImagePath} />
          <Button variant="danger me-2" onClick={removeHeaderImage}>🗑️</Button>
        </div>
      ) : (
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Label>Header Image</Form.Label>
          <Form.Control type="file" onChange={e => setHeaderImage(e.target.files[0])} />
        </Form.Group>
      )}

      {profileImagePath ? (
        <div style={{display: "inline-block"}}>
          <Image src={profileImagePath} roundedCircle />
          <Button variant="danger me-2" onClick={removeProfileImage}>🗑️</Button>
        </div>
      ) : (
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Label>Profile Picture</Form.Label>
          <Form.Control type="file" onChange={e => setProfileImage(e.target.files[0])} />
        </Form.Group>
      )}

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
     
      <Button className='mt-2 me-3' variant="success" onClick={save}>Save</Button>
    </Form>
  )
}

export default Profile
