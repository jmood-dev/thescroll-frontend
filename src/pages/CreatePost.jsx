import { useEffect, useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { Link, useNavigate, useSearchParams } from 'react-router'
import Post from '../components/Post'

function CreatePost() {
  const API_URL = import.meta.env.VITE_API_URL

  const [text, setText] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const [parentPost, setParentPost] = useState(null)
  const [sharedPost, setSharedPost] = useState(null)

  const parentPostId = searchParams.get("parentPost")
  const sharedPostId = searchParams.get("sharedPost")

  const navigate = useNavigate()

  useEffect(() => {
    if (parentPostId || sharedPostId) {
      fetchPost()
    }
  }, [])

  async function createPost() {
    const API_URL = import.meta.env.VITE_API_URL
    try {
      const res = await axios.post(`${API_URL}/posts`, {text, parentPost: parentPostId, sharedPost: sharedPostId})
      navigate("/post/" + res.data.data)
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  async function fetchPost() {
    try {
      if (parentPostId) {
        const res = await axios.get(`${API_URL}/posts/${parentPostId}`)
        setParentPost(res.data.data)
      } else if (sharedPostId) {
        const res = await axios.get(`${API_URL}/posts/${sharedPostId}`)
        setSharedPost(res.data.data)
      }
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  return (
    <div>
      {parentPost && (
        <>
          <Post post={parentPost} hideActions={true} />
          <h2 className="display-6 mt-3">Add Comment</h2>
        </>
      )}
      <Form>
        <Form.Group className="mt-3 mb-3">
          <Form.Control as="textarea" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        </Form.Group>
        {sharedPost && (
          <>
            <h2 className="display-6">Post To Share</h2>
            <Post post={sharedPost} hideActions={true} />
          </>
        )}
        <Button className='mt-3' onClick={createPost} variant="primary">{parentPost ? "Comment" : sharedPost ? "Share" : "Post"}</Button>
      </Form>
      
    </div>
  )
}

export default CreatePost
