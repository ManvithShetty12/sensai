import React from 'react'
import { SignInButton, SignedOut, SignedIn, UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { ChevronDown, FileText, GraduationCap, LayoutDashboard, PenBox, StarIcon } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { checkUser } from '@/lib/checkUser'
const Header = async() => {
  await checkUser();
  return (
    <header className='fixed top-0 w-full border-b  backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/80 bg-background/60'>
      <nav className='container mx-auto px-4 h-16 flex items-center justify-between '>
        <Link href='/'>
          <Image src='/logo.png' width={200} height={60} className='h-12 py-1 w-auto object-contain' alt='Sensai image' />
        </Link>

        <div className='flex items-center space-x-2 md:space-x-4'>
          <SignedIn>
            <Link href='/dashboard'>
              {/* what is this variant outline */}
              <Button variant='outline'>
                <LayoutDashboard className='h-2 w-2' />
                <span className='hidden md:block'>Industry Insights</span>
              </Button>
            </Link>


            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button>
                  <StarIcon className='h-2 w-2' />
                  <span className='hidden md:block'>Growth Tools</span>
                  {/* after giving the height and width the icon is not growing why */}
                  <ChevronDown className='h-4 w-4' />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link href='/resume' className='flex gap-2 items-center'>
                    <FileText className='h-4 w-4' />
                    {/* in this the element should be in span tag */}
                    <span>Build Resume</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href='/ai-cover-letter' className='flex gap-2 items-center'>
                    <PenBox className='h-4 w-4' />
                    <span>Cover Letter</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href='/interview' className='flex gap-2 items-center'>
                    <GraduationCap className='h-4 w-4' />
                    <span>Interview Prep</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>

          <SignedOut>
            <SignInButton>
              {/* remember this */}
              <Button variant='outline'>Sign In</Button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton appearance={
              {
                elements: {
                  avatarBox: 'w-10,h-10',
                  userButtonPopoverCard: 'shadow-xl',
                  userPreviewMainIdentifier: 'font-semibold'
                }
              }
              // important
            } afterSignOutUrl='/' />
          </SignedIn>
        </div>
      </nav>
    </header>
  )
}

export default Header
