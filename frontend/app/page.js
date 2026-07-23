import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      <Link href="/login">Login</Link>

      <br /><br />

      <Link href="/tasks">Tasks</Link>
    </div>
  );
}