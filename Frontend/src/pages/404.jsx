function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh]">
      <h1 className="text-xl font-semibold">404</h1>
      <p className="text-slate-700 mt-2">Page not found.</p>
      <a href="/" className="mt-4 text-blue-500 hover:underline">
        Go back home
      </a>
    </div>
  );
}

export default NotFound;