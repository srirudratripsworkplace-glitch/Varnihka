import { Under99Properties } from "@/components/properties";
import { PageHeading } from "@/components/page-heading";
export const metadata = { title: "Properties Under ₹99 Lakhs" };
export default function Page() { return <><PageHeading label="Under ₹99 lakhs" title="A place within reach." text="Published available property listings priced below ₹99,00,000." /><section className="section"><Under99Properties /></section></>; }
