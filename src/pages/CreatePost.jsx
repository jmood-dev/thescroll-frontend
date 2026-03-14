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
  const [image1, setImage1] = useState(null)
  const [image2, setImage2] = useState(null)
  const [image3, setImage3] = useState(null)
  const [image4, setImage4] = useState(null)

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
      const formData = new FormData()
      formData.append("text", text)
      if (parentPostId) formData.append("parentPost", parentPostId)
      if (sharedPost) formData.append("sharedPost", sharedPostId)
      if (image1) formData.append("image1", image1)
      if (image2) formData.append("image2", image2)
      if (image3) formData.append("image3", image3)
      if (image4) formData.append("image4", image4)
      const res = await axios.post(`${API_URL}/posts`, formData)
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
      {!parentPost && !sharedPost && (
        <>
          <h2 className="display-6 mt-3">Create Post</h2>
        </>
      )}
      <Form>
        <Form.Group className="mt-3 mb-3">
          <Form.Control as="textarea" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        </Form.Group>
        <Form.Label>Attach up to 4 images</Form.Label>
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Control type="file" onChange={e => setImage1(e.target.files[0])} />
        </Form.Group>
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Control type="file" onChange={e => setImage2(e.target.files[0])} />
        </Form.Group>
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Control type="file" onChange={e => setImage3(e.target.files[0])} />
        </Form.Group>
        <Form.Group controlId="formFile" className="mb-3">
          <Form.Control type="file" onChange={e => setImage4(e.target.files[0])} />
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
