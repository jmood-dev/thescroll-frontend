import axios from 'axios';
import { useEffect, useState } from 'react';
import { Button, Card, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router';

function Post({post}) {
  const [comments, setComments] = useState([])

  const navigate = useNavigate()

  const {author} = post

  useEffect(() => {
    fetchComments()
  }, [])

  async function fetchComments() {
    try {
      const API_URL = import.meta.env.VITE_API_URL
      const res = await axios.get(`${API_URL}/posts/${post._id}/comments`)
      setComments(res.data.data)
    } catch (error) {
      alert('Could not fetch comments')
      console.log(error)
    }
  }

  function navigateToPost() {
    navigate("/post/" + post._id)
  }

  return (
    <Card className="mt-2">
      <Card.Header as="h5" onClick={navigateToPost}>
        @{author.username} ({author.displayName})
      </Card.Header>
      <Card.Body>
        {/* <Card.Title>Special title treatment</Card.Title> */}
        <Card.Text>
          {post.text}
        </Card.Text>
        <Button variant="primary me-2">Like👍</Button>
        Number of likes: {post.likes.length}
        <ListGroup variant="flush">
          <p className='lead mt-2 mb-0'>Comments</p>
          {comments.map(c => (
            <ListGroup.Item key={c._id}>
              @{c.author.username}: {c.text}
            </ListGroup.Item>
          ))}
          
        </ListGroup>
        
      </Card.Body>
    </Card>
  );
}

export default Post;