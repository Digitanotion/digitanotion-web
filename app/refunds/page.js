import LegalPage from "@/modules/legal/LegalPage";
import { refunds as doc } from "@/modules/legal/documents";

export const metadata = { title: doc.title, description: doc.summary };

export default function Page() {
  return <LegalPage {...doc} />;
}
