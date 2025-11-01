import React from 'react'
import AdvancedCalculator from '../../Components/AdvanceCalculator/AdvanceCal'
import Hero from '../../Components/Hero/Hero'

const AdvanceCal = ({page}) => {
  return (
    <>
    <Hero page={page}/>
        <AdvancedCalculator />
    </>
  )
}

export default AdvanceCal