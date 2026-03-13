import { useEffect, useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { useNavigate } from 'react-router'

function CreatePost() {
  const API_URL = import.meta.env.VITE_API_URL

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
  }, [])

  async function createList() {
    try {
      const res = await axios.post(`${API_URL}/lists`, {name, description})
      navigate("/editlist/" + res.data.data)
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  return (
    <div>
      <h1 className="display-4">New List</h1>
      <Form>
        <Form.Group className="mb-3">
          <span style={{color: 'red'}}>* </span>
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" placeholder="Enter a name" autoComplete='false' required
            value={name} onChange={(e) => setName(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control type="text" placeholder="Enter a description" autoComplete='false' required
            value={description} onChange={(e) => setDescription(e.target.value)} />
        </Form.Group>
        <Button className='mt-3' onClick={createList} variant="primary">Create</Button>
      </Form>
    </div>
  )
}

export default CreatePost
