import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { PageShell } from "../../components/PageShell";

export function NotFoundPage(): ReactNode {
  return (
    <PageShell title="Page not found">
      <Link className="mt-4 inline-flex min-h-11 items-center gap-2 underline" to="/">
        <ArrowLeft aria-hidden="true" size={20} />
        Back home
      </Link>
    </PageShell>
  );
}
