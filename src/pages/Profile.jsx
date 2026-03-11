import { useEffect, useState } from 'react'
import { Form, Button, Image } from 'react-bootstrap'

import axios from 'axios'
import { Link, useNavigate, useParams } from 'react-router'
import Post from '../components/Post'

function Profile() {
  const [user, setUser] = useState({})
  const [posts, setPosts] = useState([])
  const {id} = useParams()

  const navigate = useNavigate()

  async function fetchUser() {
    const API_URL = import.meta.env.VITE_API_URL
    const res = await axios.get(`${API_URL}/users/${id}`)
    setUser(res.data.data)
    const postsRes = await axios.get(`${API_URL}/posts?author=${id}`)
    setPosts(postsRes.data.data)
  }

  useEffect(() => {
    fetchUser()
  }, [])

  useEffect(() => {
    fetchUser()
  }, [id])

  return (
    <div>
      {user.headerImg && (<Image src={user.headerImg} />)}
      {user.profileImg && (<Image src={user.profileImg} roundedCircle />)}
      <h1 className="display-4">{user.displayName}</h1>
      <p className='text-secondary'>@{user.username}</p>
      {user.bio && (<p>Bio: {user.bio}</p>)}
      {user.job && (<p>Job: {user.job}</p>)}
      {user.location && (<p>Location: {user.location}</p>)}
      {user.link && (<a target="_blank" href={user.link}>{user.link}</a>)}
      {posts.map(p => (
        <Post 
          key={p._id}
          post={p}
        />
      ))}
    </div>
  )
}

export default Profile
