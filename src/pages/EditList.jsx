import { useEffect, useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { useNavigate, useParams } from 'react-router'
import User from '../components/User'

function CreatePost() {
  const API_URL = import.meta.env.VITE_API_URL

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [members, setMembers] = useState([])

  const {id} = useParams()

  const navigate = useNavigate()

  useEffect(() => {
    fetchList()
  }, [])

  async function fetchList() {
    try {
      const res = await axios.get(`${API_URL}/lists/`, {name, description})
      const list = res.data.data.find(l => l._id == id)
      setName(list.name)
      setDescription(list.description)
      setMembers(list.members)
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  async function saveList() {
    try {
      const res = await axios.patch(`${API_URL}/lists/${id}`, {name, description})
      navigate("/lists")
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  async function removeMember(memberId) {
    console.log(memberId)
    try {
      const res = await axios.post(`${API_URL}/lists/${id}/members`, {action: "remove", member: memberId})
      const newMembers = members.filter(m => m._id != memberId)
      setMembers(newMembers)
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  async function startDelete() {
    const answer = confirm("Are you sure you want to delete this list?")
    if (answer) {
      try {
        const res = await axios.delete(`${API_URL}/lists/${id}`)
        navigate('/lists')
      } catch (error) {
        console.log("Couldn't delete post", error)
      }
    }
  }

  return (
    <div>
      <h1 className="display-4">Edit List</h1>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" placeholder="Enter a name" autoComplete='false' required
            value={name} onChange={(e) => setName(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control type="text" placeholder="Enter a description" autoComplete='false' required
            value={description} onChange={(e) => setDescription(e.target.value)} />
        </Form.Group>
        <Button className='mt-3' onClick={saveList} variant="primary">Save</Button>
        <Button className='mt-3 ms-2' onClick={startDelete} variant="danger">DELETE LIST</Button>
        <h1 className="display-6 mt-4">Members</h1>
        {members.map(member => (
          <div className='mb-2'>
            <span>
              <User user={member} />
              <Button className='mt-3 ms-2' size="sm" onClick={() => removeMember(member._id)} variant="danger">Remove</Button>
            </span>
          </div>
        ))}
      </Form>
    </div>
  )
}

export default CreatePost
