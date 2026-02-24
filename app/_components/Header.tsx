'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SignInButton, useUser } from '@clerk/nextjs'

const menuOptions = [
  { name: 'Home', path: '/' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Contact us', path: '/contact-us' },
]

function Header() {

  const {user} = useUser();  

  return (
    <div className="flex justify-between items-center p-4">
      
      {/* Logo */}
      <div className="flex gap-2 items-center">
        <Image src="/logo.svg" alt="logo" width={30} height={30} />
        <h2 className="font-bold text-2xl">Plan me a Trip</h2>
      </div>

      {/* Menu Options */}
      <div className="flex gap-5 items-center">
        {menuOptions.map((menu) => (
          <Link
            key={menu.path}
            href={menu.path}
            className="text-lg hover:scale-105 transition-all hover:text-primary "
          >
            {menu.name}
          </Link>
        ))}
      </div>

      {/* Get started button */}
      {!user? <SignInButton mode='modal'>
      <Button>
  Get started
</Button>
</SignInButton> :
<Link href={'/create-new-trip'}>
<Button>Create New Trip</Button>
</Link>}
</div>
  )
}

export default Header
