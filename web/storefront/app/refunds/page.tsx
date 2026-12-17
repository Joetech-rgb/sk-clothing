import { LegalPage } from "../../components/LegalPage";
import { REFUNDS } from "../../lib/legal/content";

export const metadata = { title: "Refund and returns policy" };

export default function Page() {
  return <LegalPage policy={REFUNDS} />;
}
