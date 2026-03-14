import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button, Card, Image, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { useOnScreen } from '../hooks/useOnScreen';
import User from './User';

function Post({post, currentUser, hideActions, location}) {
  const API_URL = import.meta.env.VITE_API_URL

  const [comments, setComments] = useState([])
  const [sharedPost, setSharedPost] = useState(null)
  const [currentUserLikes, setCurrentUserLikes] = useState(false)
  const [numLikes, setNumLikes] = useState(0)
  const [viewRecorded, setViewRecorded] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [isHidden, setIsHidden] = useState(false)

  const elementRef = useRef(null)
  const isOnScreen = useOnScreen(elementRef)

  const navigate = useNavigate()

  const {author} = post

  useEffect(() => {
    setIsHidden(false)
    fetchComments()
    fetchSharedPost()
    setNumLikes(post.likes.length)
  }, [])

  useEffect(() => {
    setIsHidden(false)
  }, [location])

  useEffect(() => {
    if (currentUser && post.likes.some(l => l._id == currentUser._id)) {
      setCurrentUserLikes(true)
    }
    if (currentUser) {
      setIsSaved(currentUser.savedPosts.includes(post._id))
    }
  }, [currentUser])

  useEffect(() => {
    if (!viewRecorded && isOnScreen) {
      setViewRecorded(true)
      recordView()
    }
  }, [isOnScreen])

  async function recordView() {
    try {
      const res = await axios.post(`${API_URL}/posts/${post._id}/view`)
    } catch (error) {
      console.log(error)
    }
  }

  async function fetchSharedPost() {
    if (post.sharedPost) {
      try {
        const res = await axios.get(`${API_URL}/posts/${post.sharedPost}`)
        setSharedPost(res.data.data)
      } catch (error) {
        console.log(error)
      }
    }
  }

  async function fetchComments() {
    try {
      const res = await axios.get(`${API_URL}/posts/${post._id}/comments`)
      setComments(res.data.data)
    } catch (error) {
      console.log(error)
    }
  }

  async function likePost() {
    try {
      const res = await axios.post(`${API_URL}/posts/${post._id}/like`, {action: "toggle"})
      setNumLikes(currentUserLikes ? numLikes - 1 : numLikes + 1)
      setCurrentUserLikes(!currentUserLikes)
    } catch (error) {
      console.log(error)
    }
  }

  async function startComment() {
    navigate("/createpost?parentPost=" + post._id)
  }

  async function startShare() {
    navigate("/createpost?sharedPost=" + post._id)
  }

  async function startDelete() {
    const answer = confirm("Are you sure you want to delete this post?")
    if (answer) {
      try {
        const res = await axios.delete(`${API_URL}/posts/${post._id}`)
        setIsHidden(true)
      } catch (error) {
        console.log("Couldn't delete post", error)
      }
    }
  }

  async function savePost() {
    setIsSaved(!isSaved)
    const res = await axios.patch(`${API_URL}/users/${currentUser._id}/savepost/${post._id}`, {action: "toggle"})
    if (location == "saved") {
      setIsHidden(true)
    }
  }

  function navigateToPost(e) {
    if (e.target.tagName == "H5") {
      navigate("/post/" + post._id)
    }
  }

  function editPost() {
    navigate("/editpost/" + post._id)
  }

  return (
    <>
      {!isHidden && (
        <Card className="mt-2" ref={elementRef}>
          <Card.Header as="h5" onClick={navigateToPost}>
            <User user={author} />
            <span style={{color: "grey", fontSize: "1rem"}}>
              {" • " + new Intl.DateTimeFormat("en-US", { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date(post.updatedAt))}
            </span>
          </Card.Header>
          <Card.Body>
            {post.text && (
              <Card.Text>
                {post.text}
              </Card.Text>
            )}
            {post.images && post.images.length > 0 && (<div style={{marginBottom: "1%"}}>
              <Image style={{maxWidth: "49%"}} src={post.images[0]} />
              <div style={{display: "inline-block", marginLeft: "1%"}}></div>
              {post.images.length > 1 && (<Image style={{maxWidth: "49%"}} src={post.images[1]} />)}
            </div>)}
            {post.images && post.images.length > 2 && (<div style={{marginBottom: "1%"}}>
              <Image style={{maxWidth: "49%"}} src={post.images[2]} />
              <div style={{display: "inline-block", marginLeft: "1%"}}></div>
              {post.images.length > 3 && (<Image style={{maxWidth: "49%"}} src={post.images[3]} />)}
            </div>)}
            {sharedPost && (
              <Card.Body>
                <Post post={sharedPost} currentUser={currentUser} />
              </Card.Body>
            )}
            {!hideActions && (
              <>
                <Button variant="secondary me-2" onClick={startComment}>💬 ({post.commentCount})</Button>
                <Button variant="secondary me-2" onClick={startShare}>🔁 ({post.shareCount})</Button>
                <Button variant={currentUserLikes ? "primary me-2" : "secondary me-2"} onClick={likePost}>👍 ({numLikes})</Button>
                <Button disabled variant="light me-2">👁️ ({post.viewCount})</Button>
                <Button variant={isSaved ? "primary me-2" : "secondary me-2"} onClick={savePost}>💾</Button>
                {author._id == currentUser._id && (
                  <>
                    <Button variant="warning me-2" onClick={editPost}>🖋️</Button>
                    <Button variant="danger me-2" onClick={startDelete}>🗑️</Button>
                  </>
                )}
              </>
            )}
            <ListGroup variant="flush">
              {comments.length > 0 && (<p className='lead mt-2 mb-0'>Comments</p>)}
              {comments.map(c => (
                <ListGroup.Item key={c._id}>
                  <Post post={c}
                    currentUser={currentUser} />
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card.Body>
        </Card>
      )}
    </>
  );
}

export default Post;