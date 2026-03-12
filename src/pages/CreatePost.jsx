import { useEffect, useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { Link, useNavigate } from 'react-router'

function CreatePost() {
  const [text, setText] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    
  }, [])

  async function createPost() {
    const API_URL = import.meta.env.VITE_API_URL
    try {
      const res = await axios.post(`${API_URL}/posts`, {text})
      navigate("/post/" + res.data.data)
    } catch (error) {
      console.log('Something went wrong', error)
    }
    
  }

  return (
    <div>
      <h1 className="display-4">Create Post</h1>
      <Form>
        <Form.Group className="mb-3">
          <Form.Control as="textarea" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        </Form.Group>
        <Button onClick={createPost} variant="primary">Post</Button>
      </Form>
    </div>
  )
}

export default CreatePost
