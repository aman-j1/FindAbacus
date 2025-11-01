import React from 'react'
import ColorPickerTool from '../../Components/ColorPicker/ColorPicker'
import Hero from '../../Components/Hero/Hero'

export const ColorPicker = ({page}) => {
  return (
    <>
    <Hero page={page}/>
    <ColorPickerTool />
    </>
  )
}
