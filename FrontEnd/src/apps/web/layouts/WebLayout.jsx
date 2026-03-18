import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function WebLayout({children}) {
  return (
    <div>
    <Navbar />
      <main>
        {children}
      </main>
    <Footer/>
    </div>
  )
}

export default WebLayout
