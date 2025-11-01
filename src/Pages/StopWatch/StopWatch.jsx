import React from 'react'
import Stopwatch from '../../Components/StopWatch/StopWatch'
import Hero from '../../Components/Hero/Hero'

const StopWatch = ({page}) => {
  return (
   <>
   <Hero  page={page}/>
   <Stopwatch/>
   </>
  )
}

export default StopWatch