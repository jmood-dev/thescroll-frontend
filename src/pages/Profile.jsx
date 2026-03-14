import { useEffect, useState } from 'react'
import { Form, Button, Image, DropdownButton, Dropdown } from 'react-bootstrap'

import axios from 'axios'
import { Link, useNavigate, useParams } from 'react-router'
import Post from '../components/Post'

function Profile({currentUser, setCurrentUser}) {
  const API_URL = import.meta.env.VITE_API_URL

  const [user, setUser] = useState({})
  const [posts, setPosts] = useState([])
  const [pinnedPost, setPinnedPost] = useState({})
  const [lists, setLists] = useState([])
  const [isUserInList, setIsUserInList] = useState(false)
  const [isFollowing, setIsFollowing] = useState(false)
  const {id} = useParams()

  const navigate = useNavigate()

  async function fetchUser() {
    const res = await axios.get(`${API_URL}/users/${id}`)
    const retrievedUser = res.data.data
    setUser(retrievedUser)
    if (currentUser && currentUser.following.includes(retrievedUser._id)) {
      setIsFollowing(true)
    }

    const postsRes = await axios.get(`${API_URL}/posts?author=${id}`)
    let nonPinnedPosts = []
    if (retrievedUser.pinnedPost) {
      postsRes.data.data.map(p => {
        if (p._id == retrievedUser.pinnedPost) {
          setPinnedPost(p)
        } else {
          nonPinnedPosts.push(p)
        }
      })
    } else {
      nonPinnedPosts = postsRes.data.data
      setPinnedPost(null)
    }
    setPosts(nonPinnedPosts)

    const listsRes = await axios.get(`${API_URL}/lists`)
    const newLists = listsRes.data.data
    newLists.map(list => {
      let hasUser = false
      for (let member of list.members) {
        if (member._id == retrievedUser._id) {
          hasUser = true
        }
      }
      list.hasUser = hasUser
      if (hasUser) {
        setIsUserInList(true)
      }
    })
    console.log("newLists", newLists)
    setLists(newLists)
  }

  async function pinPost(post) {
    try {
      const res = await axios.patch(`${API_URL}/users/${id}/pinpost/${post._id}`, {action: "toggle"})
      fetchUser()
    } catch (error) {
      console.log("Unable to pin post", error)
    }
  }

  async function follow() {
    if (!isFollowing) {
      setIsFollowing(!isFollowing)
      try {
        const res = await axios.patch(`${API_URL}/users/${currentUser._id}/follow/${id}`, {})
        let newCurrentUser = JSON.parse(JSON.stringify(currentUser))
        newCurrentUser.following.push(id)
        setCurrentUser(newCurrentUser)
      } catch (error) {
        console.log("Unable to follow user", error)
      }
    } else {
      setIsFollowing(!isFollowing)
      try {
        const res = await axios.patch(`${API_URL}/users/${currentUser._id}/follow/${id}`, {unfollow: "true"})
        let newCurrentUser = JSON.parse(JSON.stringify(currentUser))
        newCurrentUser.following = currentUser.following.filter(f => f != id)
        setCurrentUser(newCurrentUser)
      } catch (error) {
        console.log("Unable to unfollow user", error)
      }
    }
  }

  async function selectList(listId, hasUser) {
    try {
      const res = await axios.post(`${API_URL}/lists/${listId}/members`, {action: "toggle", member: id})
      const newLists = JSON.parse(JSON.stringify(lists))
      let newHasUser = false
      newLists.map(list => {
        if (list._id == listId) {
          if (hasUser) {
            list.members = list.members.filter(member => member._id != id)
            list.hasUser = false
          } else {
            list.members.push(user)
            list.hasUser = true
            newHasUser = true
          }
        } else {
          for (let member of list.members) {
            if (member._id == id) {
              newHasUser = true
            }
          }
        }
      })
      setIsUserInList(newHasUser)
      setLists(newLists)
    } catch (error) {
      console.log("Unable to toggle user in list", error)
    }
  }

  function sendMessage() {
    navigate("/messages/" + user._id)
  }

  function edit() {
    navigate("/editprofile")
  }

  useEffect(() => {
    fetchUser()
  }, [])

  useEffect(() => {
    fetchUser()
  }, [id])

  return (
    <div>
      {user.headerImg && (<Image style={{width: "100%", maxHeight: "200px", marginBottom: "64px"}} src={user.headerImg} />)}
      {user.profileImg && (
        <div style={{position: "relative"}}>
          <Image style={{width: "128px", height: "128px", position: "absolute", border: "3px white solid", left: "16px", bottom: "0px", backgroundColor: "white"}} src={user.profileImg} roundedCircle />
          {user && currentUser && user._id != currentUser._id && (
            <div style={{bottom: "16px", right: "0px", position: "absolute"}}>
              <Button style={{display: "inline-block"}} className='mt-2 me-3' variant={isFollowing ? "primary" : "secondary"} onClick={follow}>{isFollowing ? "Following" : "Follow"}</Button>
              <DropdownButton style={{display: "inline-block", top: "4px"}}  className='mt-2 me-3' variant={isUserInList ? "primary" : "secondary"} id="dropdown-item-button" title="Choose Lists...">
                {lists.map(list => (
                  <Dropdown.Item as="button" onClick={() => selectList(list._id, list.hasUser)}>{list.hasUser ? "✔ " : ""}{list.name}</Dropdown.Item>
                ))}
              </DropdownButton>
              <Button style={{display: "inline-block"}} className='mt-2 me-3' variant="secondary" onClick={sendMessage}>Send Message</Button>
            </div>
          )}
        </div>
        )}
      <h1 className="display-4">{user.displayName}</h1>
      <p className='text-secondary'>@{user.username}</p>
      {user.createdAt && (<p>Joined on {new Intl.DateTimeFormat("en-US", { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(user.createdAt))}</p>)}
      {user.following && (<p>Following: {user.following.length}</p>)}
      {user && (<p>Followers: {user.followerCount}</p>)}
      {user.bio && (<p>Bio: {user.bio}</p>)}
      {user.job && (<p>Job: {user.job}</p>)}
      {user.location && (<p>Location: {user.location}</p>)}
      {user.link && (<a style={{display: "block"}} target="_blank" href={user.link}>{user.link}</a>)}
      {user && currentUser && user._id != currentUser._id ? 
        !user.profileImg && (
        <div>
          <Button className='mt-2 me-3' variant={isFollowing ? "primary" : "secondary"} onClick={follow}>{isFollowing ? "Following" : "Follow"}</Button>
          <DropdownButton className='mt-2 me-3' variant={isUserInList ? "primary" : "secondary"} id="dropdown-item-button" title="Choose Lists...">
            {lists.map(list => (
              <Dropdown.Item as="button" onClick={() => selectList(list._id, list.hasUser)}>{list.hasUser ? "✔ " : ""}{list.name}</Dropdown.Item>
            ))}
          </DropdownButton>
          <Button className='mt-2 me-3' variant="secondary" onClick={sendMessage}>Send Message</Button>
        </div>
      ) : (
        <Button className='mt-2 me-3' variant="warning" onClick={edit}>Edit</Button>
      )}
      {pinnedPost && pinnedPost.author && (
        <div>
          <span style={{display: "flex"}}>
            {user && currentUser && user._id == currentUser._id && (<span><Button className='mt-2 me-3' variant="warning" onClick={() => pinPost(pinnedPost)}>📍</Button></span>)}
            <span style={{flexGrow: "1"}}>
              <h3>Pinned Post</h3>
              <Post post={pinnedPost} 
                currentUser={currentUser} 
              />
            </span>
          </span>
          <hr />
        </div>
      )}
      {posts.map(p => (
        <span style={{display: "flex"}}>
          {user && currentUser && user._id == currentUser._id && (<span><Button className='mt-2 me-3' variant="info" onClick={() => pinPost(p)}>📍</Button></span>)}
          <span style={{flexGrow: "1"}}>
            <Post
              key={p._id}
              post={p}
              currentUser={currentUser} 
            />
          </span>
        </span>
      ))}
    </div>
  )
}

export default Profile
