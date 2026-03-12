import axios from "axios"
import Post from "../components/Post"
import { useEffect, useState } from "react"
import { useParams } from "react-router"

function Feed({currentUser, type}) {
  const [posts, setPosts] = useState([])

  const {id: listId} = useParams()

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    fetchPosts()
  }, [type, listId])

  async function fetchPosts() {
    try {
      const API_URL = import.meta.env.VITE_API_URL
      let res
      if (type == "all") {
        res = await axios.get(`${API_URL}/posts`)
      } else if (type == "following") {
        res = await axios.get(`${API_URL}/posts?following=true`)
      } else if (type == "list") {
        res = await axios.get(`${API_URL}/posts?list=` + listId)
      } 
      setPosts(res.data.data)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      {posts.map(p => (
        <Post 
          key={p._id}
          post={p}
          currentUser={currentUser}
        />
      ))}
    </div>
  )
}

export default Feed
