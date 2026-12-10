"use client";

export default function TrackedLink({
  href, label, kind = "broadcaster", children,
}: {
  href: string;
  label: string;
  kind?: "broadcaster" | "community" | "external";
  children: React.ReactNode;
}) {
  async function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    try {
      await fetch("/api/track", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type: "click", kind, url: href, label }),
        keepalive: true,
      });
    } catch {}
    window.open(href, "_blank", "noopener");
  }
  return (
    <a href={href} onClick={onClick} rel="nofollow sponsored" target="_blank">
      {children}
    </a>
  );
}