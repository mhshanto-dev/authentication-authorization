import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div className='border p-5 bg-zinc-700'>
            <div className="flex gap-10 justify-center">
              <li>
                  <Link href={'/'}>Home</Link>
              </li>
               <li> <Link href={'/about'}>About</Link></li>
            <li>
            <Link href={'/models'}>Models</Link>
            </li>
            <li>
                <Link href={'/signup'}>Sign Up</Link>
            </li>
            <li>
                  <Link href={'/signin'}>Sign In</Link>
            </li>
            </div>
            
        </div>
    );
};

export default Navbar;