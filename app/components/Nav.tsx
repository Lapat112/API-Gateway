import React from 'react'
import Link from 'next/link'

function Nav() {
  return (
    <nav className='flex gap-4 border-b p-4'>
        
        <Link href="/olopage" >Test</Link>
    </nav>
  )
}

export default Nav