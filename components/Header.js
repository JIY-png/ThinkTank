import Image from "next/image";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";

// Header with navigation shown on every page (via layout.js).
export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="logo" aria-label="ThinkTank home">
        <Image src="/logo.jpg" alt="" width={44} height={44} className="logo-img" priority />
        ThinkTank
      </Link>
      <NavLinks />
    </header>
  );
}
