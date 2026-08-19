import Link from "next/link";
import { getVendor } from "@/lib/persistence";
import { DestinationForm } from "./DestinationForm";

// Always read the durable record from the database on every request.
export const dynamic = "force-dynamic";

const box: React.CSSProperties = {
  background: "#111820",
  border: "1px solid #1e2a36",
  borderRadius: 10,
  padding: 20,
};

const mono: React.CSSProperties = {
  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
};

export default async function Page() {
  const vendor = await getVendor();

  return (
    <main
      style={{
        width: "100%",
        maxWidth: 680,
        margin: "0 auto",
        padding: "40px 20px 64px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <header>
        <h1 style={{ margin: 0, fontSize: 22, letterSpacing: -0.2 }}>StateMirror</h1>
        <p style={{ margin: "6px 0 0", color: "#8b98a5", fontSize: 14 }}>
          A release is verified by durable state after reload — not by a success message.
        </p>
        <p style={{ margin: "10px 0 0", fontSize: 14 }}>
          <Link href="/verification" style={{ color: "#4ea1ff" }}>
            View verification proof →
          </Link>
        </p>
      </header>

      <section style={box} aria-labelledby="durable-heading">
        <h2 id="durable-heading" style={{ margin: "0 0 12px", fontSize: 15 }}>
          Vendor record (read from the database on load)
        </h2>
        <dl
          style={{
            margin: 0,
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: "8px 16px",
            fontSize: 14,
          }}
        >
          <dt style={{ color: "#8b98a5" }}>Vendor</dt>
          <dd style={{ margin: 0 }} data-testid="vendor-name">
            {vendor.name}
          </dd>

          <dt style={{ color: "#8b98a5" }}>Saved payment destination</dt>
          <dd style={{ margin: 0, ...mono, color: "#e6edf3" }} data-testid="durable-destination">
            {vendor.paymentDestination}
          </dd>

          <dt style={{ color: "#8b98a5" }}>Version</dt>
          <dd style={{ margin: 0, ...mono }} data-testid="vendor-version">
            {vendor.version}
          </dd>

          <dt style={{ color: "#8b98a5" }}>Updated at</dt>
          <dd style={{ margin: 0, ...mono, color: "#8b98a5" }}>
            {vendor.updatedAt.toISOString()}
          </dd>
        </dl>
      </section>

      <DestinationForm />

      <section style={{ ...box, background: "#0d141b" }}>
        <h2 style={{ margin: "0 0 8px", fontSize: 14, color: "#8b98a5" }}>
          Reproduce the defect
        </h2>
        <ol
          style={{
            margin: 0,
            paddingLeft: 18,
            color: "#8b98a5",
            fontSize: 13,
            lineHeight: 1.6,
          }}
        >
          <li>
            Enter a new destination and click{" "}
            <strong style={{ color: "#e6edf3" }}>Approve change</strong>.
          </li>
          <li>
            The UI reports <strong style={{ color: "#3fb950" }}>Approved</strong>.
          </li>
          <li>
            Reload the page. The saved destination above is unchanged — the write never
            persisted.
          </li>
        </ol>
      </section>
    </main>
  );
}
