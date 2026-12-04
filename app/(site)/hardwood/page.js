import { createCmsServicePage } from "@/lib/create-cms-service-page";

const { generateMetadata, Page } = createCmsServicePage("hardwood");

export { generateMetadata };
export default Page;

export const dynamic = "force-dynamic";