import CyBouncer from "@/modules/services/cybouncer/index";

export const metadata = {
  title: "CyBouncer: Managed Cybersecurity in Nigeria",
  description:
    "Security monitoring, vulnerability management, backups and incident response for Nigerian businesses, with plans for every size.",
};

export default function CyBouncerPage() {
  return <CyBouncer />;
}
