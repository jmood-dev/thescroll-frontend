import './App.css'

import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router'
import { Container } from 'react-bootstrap'

import axios from 'axios'

import AppNavbar from './components/AppNavbar'
import LandingPage from './pages/Landing'
import LoginPage from './pages/Login'
import RegisterPage from './pages/Register'
import UsersPage from './pages/Users'
import ProfilePage from './pages/Profile'
import EditProfile from './pages/EditProfile'
import AccountPage from './pages/Account'
import Feed from './pages/Feed'
import CreatePost from './pages/CreatePost'
import ViewPost from './pages/ViewPost'
import EditPost from './pages/EditPost'
import ListsPage from './pages/Lists'
import CreateList from './pages/CreateList'
import EditList from './pages/EditList'
import MessagesPage from './pages/Messages'
import MessageThread from './components/MessageThread'
import { useEffect, useState } from 'react'


function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getCurrentUser()
  }, [])

  async function getCurrentUser() {
    try {
      setIsLoading(true)
      const API_URL = import.meta.env.VITE_API_URL
      const res = await axios.get(`${API_URL}/users/current-user`)
      setCurrentUser(res.data.user)
      setIsLoading(false)
    } catch (error) {
      console.log('Something went wrong', error)
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div>Loading...</div>
    )
  }

  return (
    <BrowserRouter>
      <AppNavbar currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <Container>
        <Routes>
          {/* <Route path='/' element={<LandingPage currentUser={currentUser} />} /> */}
          <Route path='/' element={
            currentUser ? (
              <LandingPage currentUser={currentUser} />
            ) : (
              <Navigate to="/login" replace />
            )
          } >
            <Route path='/' element={<Feed type="all" currentUser={currentUser} />} />
            <Route path='/following' element={<Feed type="following" currentUser={currentUser} />} />
            <Route path='/list/:id' element={<Feed type="list" currentUser={currentUser} />} />
            <Route path='/saved' element={<Feed type="saved" currentUser={currentUser} />} />
          </Route>
          <Route path='/login' 
            element={<LoginPage setCurrentUser={setCurrentUser} />} />
          <Route path='/register' 
            element={<RegisterPage setCurrentUser={setCurrentUser} />} />
          <Route path='/users' 
            element={<UsersPage />} />
          <Route path='/lists' 
            element={<ListsPage />} />
          <Route path='/createlist' 
            element={<CreateList />} />
          <Route path='/editlist/:id' 
            element={<EditList />} />
          <Route path='/profile/:id'
            element={<ProfilePage currentUser={currentUser} setCurrentUser={setCurrentUser} />} />
          <Route path='/editprofile'
            element={<EditProfile currentUser={currentUser} setCurrentUser={setCurrentUser} />} />
          <Route path='/account' 
            element={<AccountPage setCurrentUser={setCurrentUser} currentUser={currentUser} />} />
          <Route path='/createpost'
            element={<CreatePost />} />
          <Route path='/post/:id'
            element={<ViewPost currentUser={currentUser} />} />
          <Route path='/editpost/:id'
            element={<EditPost currentUser={currentUser} />} />
          <Route path='/messages'
            element={<MessagesPage currentUser={currentUser} />} >
              <Route path='/messages/:id' element={<MessageThread currentUser={currentUser} />} />
          </Route>
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App
