import { Admin } from "@/components/admin";
export const metadata = {
  title: "Admin Portal",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <Admin />;
}
