export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-md rounded-lg border border-card-border bg-card p-6">
        <h1 className="text-xl font-bold text-foreground">404 Page Not Found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Did you forget to add the page to the router?
        </p>
      </div>
    </div>
  );
}
