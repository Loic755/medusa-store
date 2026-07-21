import Link from "next/link";

export default function Home() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
      <h1>🛍️ Medusa Storefront</h1>
      <p>Your custom e-commerce frontend — built with Next.js + MedusaJS.</p>
      <p>
        Replace this scaffold with your actual storefront code. The Docker
        build is production-ready (standalone output, multi-stage).
      </p>
      <hr />
      <h2>Quick Links</h2>
      <ul>
        <li>Store API → <code>http://localhost:9000/store</code></li>
        <li>Admin API → <code>http://localhost:9000/admin</code></li>
        <li>
          <Link href="/api/health">Health check</Link>
        </li>
      </ul>
    </main>
  );
}
