import { LegalPage } from "../../components/LegalPage";
import { TERMS } from "../../lib/legal/content";

export const metadata = { title: "Terms of use" };

export default function Page() {
  return <LegalPage policy={TERMS} />;
}
