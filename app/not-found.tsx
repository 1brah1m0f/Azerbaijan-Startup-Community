import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-semibold">404</h1>
      <p className="text-muted-foreground">Səhifə tapılmadı.</p>
      <Link href="/" className="text-primary underline">
        Ana səhifə
      </Link>
    </main>
  );
}
