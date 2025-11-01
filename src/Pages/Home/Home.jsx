import React from 'react'
import Hero from '../../Components/Hero/Hero'
import Tools from '../../Components/Tools/Tools'

const Home = ({page}) => {
  return (
    <>
        <Hero page={page}/>
        <Tools />
    </>
  )
}

export default Home