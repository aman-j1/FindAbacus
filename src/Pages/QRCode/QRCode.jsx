import React from 'react'
import QRCodeGenerator from '../../Components/QRCode/QRCode'
import Hero from '../../Components/Hero/Hero'

const QRCode = ({page}) => {
  return (
    <>
    <Hero page={page}/>
        <QRCodeGenerator />
    </>
  )
}

export default QRCode