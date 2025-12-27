import React from 'react'
import SidebarNav from './sidebar'

const Layout = () => {
  return (
    <div className='relative'>
        <div className='fixed left-0'>
        <SidebarNav  />
        </div>
    </div>
  )
}

export default Layout