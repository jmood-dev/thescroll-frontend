import axios from "axios"
import Post from "../components/Post"
import { useEffect, useState } from "react"
import { NavLink, Outlet } from "react-router"
import { Button, Nav } from "react-bootstrap"

function Landing({currentUser}) {
  const [lists, setLists] = useState([])

  useEffect(() => {
    fetchLists()
  }, [])

  async function fetchLists() {
    const API_URL = import.meta.env.VITE_API_URL
    const res = await axios.get(`${API_URL}/lists`)
    console.log("Current User Lists", res.data.data)
    setLists(res.data.data)
  }

  return (
    <div>
      <Button className="mt-2" variant="primary" as={NavLink} to="createpost">Create Post</Button>
      <Nav className="mt-2" variant="tabs" defaultActiveKey="/">
        <Nav.Item>
          <Nav.Link as={NavLink} to="/">All</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link as={NavLink} to="/following">Following</Nav.Link>
        </Nav.Item>
        {lists.map(list => (
          <Nav.Item>
            <Nav.Link as={NavLink} to={"/list/" + list._id}>{list.name}</Nav.Link>
          </Nav.Item>
        ))}
        <Nav.Item>
          <Nav.Link as={NavLink} to="/saved">Saved</Nav.Link>
        </Nav.Item>
        
      </Nav>
      <h1 className="display-4">Posts</h1>
      <Outlet />
    </div>
  )
}

export default Landing
