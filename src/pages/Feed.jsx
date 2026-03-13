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
      let posts = []
      if (type == "all") {
        res = await axios.get(`${API_URL}/posts?type=MainPost`)
        posts.push(...res.data.data)
        res = await axios.get(`${API_URL}/posts?type=Share`)
        posts.push(...res.data.data)
      } else if (type == "following") {
        res = await axios.get(`${API_URL}/posts?type=MainPost&following=true`)
        posts.push(...res.data.data)
        res = await axios.get(`${API_URL}/posts?type=Share&following=true`)
        posts.push(...res.data.data)
      } else if (type == "list") {
        res = await axios.get(`${API_URL}/posts?type=MainPost&list=` + listId)
        posts.push(...res.data.data)
        res = await axios.get(`${API_URL}/posts?type=Share&list=` + listId)
        posts.push(...res.data.data)
      } else if (type == "saved") {
        res = await axios.get(`${API_URL}/users/${currentUser._id}/savedposts`)
        posts.push(...res.data.data)
      }
      setPosts(posts)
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
          location={type}
        />
      ))}
    </div>
  )
}

export default Feed
