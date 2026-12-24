export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="lost">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>It may have moved, or the link has a typo. Everything else is on the front page.</p>
        <a className="btn btn-full" href="/">
          <span>Go to the front page</span>
        </a>
      </div>
    </main>
  );
}
