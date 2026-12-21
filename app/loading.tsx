export default function Loading() {
  return (
    <main className="guide-page" role="status">
      <p>Loading portfolio…</p>
      {[1, 2, 3].map((i) => (
        <div key={i} className="blueprint animate-pulse h-24 my-5" />
      ))}
    </main>
  );
}
