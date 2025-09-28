import Link from "next/link";

export default function MenuBar() {
  return (
    <>
      <div className="flex justify-center gap-4 py-6 bg-orange-600 text-white">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>    
        <Link href="/login">Login</Link>    
        <Link href="/register">Register</Link>    
        <Link href="/major">Major</Link>    
      </div>
    </>
  );
}
