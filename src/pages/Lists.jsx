import { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'

import axios from 'axios'
import { NavLink } from 'react-router'

function Lists() {
  const [lists, setLists] = useState([])

  useEffect(() => {
    async function fetchLists() {
      const API_URL = import.meta.env.VITE_API_URL
      const res = await axios.get(`${API_URL}/lists/`)
      setLists(res.data.data)
    }
    fetchLists()
  }, [])

  return (
    <div>
      <Button className="mt-2" variant="primary" as={NavLink} to="/createlist">Create List</Button>
      <h1 className="display-4">Lists</h1>
      {lists.map(list => (
        <div key={list._id} className='mb-2'>
          <span className='fs-5'>{list.name}</span> <Button className="mt-2" variant="warning" as={NavLink} to={"/editlist/" + list._id}>Edit</Button>
        </div>
      ))}
    </div>
  )
}

export default Lists
