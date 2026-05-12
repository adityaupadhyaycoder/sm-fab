export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center bg-surface text-on-surface">
      <div className="text-center">
        <h1 className="font-heading-lg text-primary uppercase">Page Not Found</h1>
        <p className="text-on-surface-variant mt-sm">The page you requested does not exist.</p>
      </div>
    </main>
  );
}
