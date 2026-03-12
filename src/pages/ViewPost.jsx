import { useEffect, useState } from 'react'

import axios from 'axios'
import { useNavigate, useParams } from 'react-router'
import Post from '../components/Post'

function ViewPost({currentUser}) {
  const [post, setPost] = useState(null)
  const {id} = useParams()

  const API_URL = import.meta.env.VITE_API_URL

  useEffect(() => {
    fetchPost()
  }, [])

  async function fetchPost() {
    try {
      const res = await axios.get(`${API_URL}/posts/${id}`)
      setPost(res.data.data)
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  return (
    <>
      {post && (
        <Post
          post={post}
          currentUser={currentUser}
        />
      )}
    </>
  )
}

export default ViewPost
