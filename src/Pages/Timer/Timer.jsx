import React from 'react'
import CountdownTimer from '../../Components/Timer/Timer'
import Hero from '../../Components/Hero/Hero'

const Timer = ({page}) => {
  return (
    <>
    <Hero page={page} />
        <CountdownTimer />
    </>
  )
}

export default Timer