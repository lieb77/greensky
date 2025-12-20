// components/Navbar.tsx
import Link from 'next/link'


export default function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
          <li>
          <Link href="/posts">Posts</Link>
        </li>
         <li>
          <Link href="/feed">Feed</Link>
        </li>
        <li>
          <Link href="/bikes">Bikes</Link>
        </li>
         <li>
          <Link href="/blog">Blog</Link>
        </li>
         <li>
          <Link href="/rides">Bike blog</Link>
        </li>
      </ul>
    </nav>
  );
}


			
	
					
					
					
			
