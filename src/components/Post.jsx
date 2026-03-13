import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button, Card, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { useOnScreen } from '../hooks/useOnScreen';

function Post({post, currentUser, hideActions}) {
  const API_URL = import.meta.env.VITE_API_URL

  const [comments, setComments] = useState([])
  const [sharedPost, setSharedPost] = useState(null)
  const [currentUserLikes, setCurrentUserLikes] = useState(false)
  const [numLikes, setNumLikes] = useState(0)
  const [viewRecorded, setViewRecorded] = useState(false)
  const [isDeleted, setIsDeleted] = useState(false)

  const elementRef = useRef(null)
  const isOnScreen = useOnScreen(elementRef)

  const navigate = useNavigate()

  const {author} = post

  useEffect(() => {
    fetchComments()
    fetchSharedPost()
    setNumLikes(post.likes.length)
  }, [])

  useEffect(() => {
    if (currentUser && post.likes.some(l => l._id == currentUser._id)) {
      setCurrentUserLikes(true)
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
        setIsDeleted(true)
      } catch (error) {
        console.log("Couldn't delete post", error)
      }
    }
  }

  function navigateToPost() {
    navigate("/post/" + post._id)
  }

  return (
    <>
      {!isDeleted && (
        <Card className="mt-2" ref={elementRef}>
          <Card.Header as="h5" onClick={navigateToPost}>
            @{author.username} ({author.displayName})
          </Card.Header>
          <Card.Body>
            {post.text && (
              <Card.Text>
                {post.text}
              </Card.Text>
            )}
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
                {author._id == currentUser._id && (
                  <Button variant="danger me-2" onClick={startDelete}>🗑️</Button>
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