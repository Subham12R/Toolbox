import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link href="/" className="text-xl font-bold">
          ToolBox
        </Link>
        <nav className="flex gap-6">
          <Link href="/dashboard" className="hover:text-primary">
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
