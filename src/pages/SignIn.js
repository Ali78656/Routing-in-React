import React from 'react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { useParams } from 'react-router'
const SignIn = () => {
  const {id} = useParams();
  return (
    <div>
          <Nav/>
          <h1>Signin , {id}</h1>
          <Footer/>
    </div>
  )
}

export default SignIn
