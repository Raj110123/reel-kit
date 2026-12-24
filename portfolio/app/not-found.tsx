import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap band lost">
      <h1>No such stop</h1>
      <p>This page doesn't exist, or it has moved.</p>
      <Link className="btn" href="/">Go to the home page</Link>
    </div>
  );
}
