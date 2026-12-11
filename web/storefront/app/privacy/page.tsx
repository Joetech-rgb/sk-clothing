import { LegalPage } from "../../components/LegalPage";
import { PRIVACY } from "../../lib/legal/content";

export const metadata = { title: "Privacy policy" };

export default function Page() {
  return <LegalPage policy={PRIVACY} />;
}
