import { useEffect, useState } from 'react'
import { Form, Button } from 'react-bootstrap'

import axios from 'axios'
import { Link, useNavigate } from 'react-router'
import User from '../components/User'

function Users() {
  const [users, setUsers] = useState([])

  const navigate = useNavigate()

  useEffect(() => {
    async function fetchUsers() {
      const API_URL = import.meta.env.VITE_API_URL
      const res = await axios.get(`${API_URL}/users/`)
      setUsers(res.data.data)
    }
    fetchUsers()
  }, [])

  return (
    <div>
      <h1 className="display-4">Users</h1>
      {users.map(user => (
        <div key={user._id} className='mb-2'>
          <User user={user} />
        </div>
        
      ))}
    </div>
  )
}

export default Users
