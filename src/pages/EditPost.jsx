import { useEffect, useState } from 'react'
import { Form, Button, Image } from 'react-bootstrap'

import axios from 'axios'
import { useNavigate, useParams } from 'react-router'

function EditPost({currentUser}) {
  const API_URL = import.meta.env.VITE_API_URL

  const {id} = useParams()

  const [text, setText] = useState('')
  const [parentPost, setParentPost] = useState(null)
  const [sharedPost, setSharedPost] = useState(null)

  const [imagePath1, setImagePath1] = useState(null)
  const [imagePath2, setImagePath2] = useState(null)
  const [imagePath3, setImagePath3] = useState(null)
  const [imagePath4, setImagePath4] = useState(null)

  const [image1, setImage1] = useState(null)
  const [image2, setImage2] = useState(null)
  const [image3, setImage3] = useState(null)
  const [image4, setImage4] = useState(null)

  const [imagesToRemove, setImagesToRemove] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    fetchPost()
  }, [])

  useEffect(() => {
    fetchPost()
  }, [id])

  async function updatePost() {
    const API_URL = import.meta.env.VITE_API_URL
    try {
      const formData = new FormData()
      formData.append("text", text)
      if (image1) formData.append("image1", image1)
      if (image2) formData.append("image2", image2)
      if (image3) formData.append("image3", image3)
      if (image4) formData.append("image4", image4)
      if (imagesToRemove) formData.append("removeImages", imagesToRemove)
      const res = await axios.patch(`${API_URL}/posts/${id}`, formData)
      navigate("/post/" + id)
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  async function fetchPost() {
    try {
      const resPost = await axios.get(`${API_URL}/posts/${id}`)
      
      setText(resPost.data.data.text)
      setImagePath1(resPost.data.data.images[0])
      setImagePath2(resPost.data.data.images[1])
      setImagePath3(resPost.data.data.images[2])
      setImagePath4(resPost.data.data.images[3])

      const parentPostId = resPost.data.data.parentPost
      const sharedPostId = resPost.data.data.sharedPost
      
      if (parentPostId) {
        const res = await axios.get(`${API_URL}/posts/${parentPostId}`)
        setParentPost(res.data.data)
      } 
      if (sharedPostId) {
        const res = await axios.get(`${API_URL}/posts/${sharedPostId}`)
        setSharedPost(res.data.data)
      }
    } catch (error) {
      console.log('Something went wrong', error)
    }
  }

  function removeImage(imageNum) {
    let newImagesToRemove = "" + imagesToRemove
    if (imagesToRemove) {
      newImagesToRemove += ","
    }

    if (imageNum == 1) {
      newImagesToRemove += imagePath1
      setImagePath1(null)
    } else if (imageNum == 2) {
      newImagesToRemove += imagePath2
      setImagePath2(null)
    } else if (imageNum == 3) {
      newImagesToRemove += imagePath3
      setImagePath3(null)
    } else if (imageNum == 4) {
      newImagesToRemove += imagePath4
      setImagePath4(null)
    }

    setImagesToRemove(newImagesToRemove)
  }

  return (
    <div>
      <h2 className="display-6 mt-3">Edit Post</h2>
      <Form>
        <Form.Group className="mt-3 mb-3">
          <Form.Control as="textarea" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        </Form.Group>
        <Form.Label style={{display: "block"}}>Attach up to 4 images</Form.Label>
        {!imagePath1 ? (
          <Form.Group controlId="formFile" className="mb-3">
            <Form.Control type="file" onChange={e => setImage1(e.target.files[0])} />
          </Form.Group>
        ) : (
          <>
            <Image className='mb-2' style={{maxWidth: "49%"}} src={imagePath1} />
            <Button className='ms-2' variant="danger me-2" onClick={() => {removeImage(1)}}>🗑️</Button>
          </>
        )}
        
        {!imagePath2 ? (
          <Form.Group controlId="formFile" className="mb-3">
            <Form.Control type="file" onChange={e => setImage2(e.target.files[0])} />
          </Form.Group>
        ) : (
          <>
            <Image className='mb-2' style={{maxWidth: "49%"}} src={imagePath2} />
            <Button className='ms-2' variant="danger me-2" onClick={() => {removeImage(2)}}>🗑️</Button>
          </>
        )}

        {!imagePath3 ? (
          <Form.Group controlId="formFile" className="mb-3">
            <Form.Control type="file" onChange={e => setImage3(e.target.files[0])} />
          </Form.Group>
        ) : (
          <>
            <Image className='mb-2' style={{maxWidth: "49%"}} src={imagePath3} />
            <Button className='ms-2' variant="danger me-2" onClick={() => {removeImage(3)}}>🗑️</Button>
          </>
        )}

        {!imagePath4 ? (
          <Form.Group controlId="formFile" className="mb-3">
            <Form.Control type="file" onChange={e => setImage4(e.target.files[0])} />
          </Form.Group>
        ) : (
          <>
            <Image className='mb-2' style={{maxWidth: "49%"}} src={imagePath4} />
            <Button className='ms-2' variant="danger me-2" onClick={() => {removeImage(4)}}>🗑️</Button>
          </>
        )}

        <Button style={{display: "block"}} className='mt-3 mb-3' onClick={updatePost} variant="success">Update</Button>
      </Form>
      
    </div>
  )
}

export default EditPost
