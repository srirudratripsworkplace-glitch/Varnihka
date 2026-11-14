import { Listings } from "@/components/properties";
import { PageHeading } from "@/components/page-heading";
export const metadata = { title: "Explore Properties" };
export default function Page() {
  return (
    <>
      <PageHeading
        label="Properties"
        title="Your next chapter starts here."
        text="Explore homes, plots and land. Find the possibility that speaks to you."
      />
      <Listings />
    </>
  );
}
