import Link from "next/link";

export default function MenuMajors() {
  return (
    <>
    <div className="flex justify-center gap-4 py-6 text-blue-600">
        <Link href="/major">Major</Link>
        <Link href="/major/account">Account</Link>
        <Link href="/major/marketing">Marketing</Link>
        <Link href="/major/dti">dti</Link>    
        <Link href="/major/dti/block">block</Link>    
        <Link href="/major/dti/normal">normal</Link>    
  
      </div>
    </>
  );
}