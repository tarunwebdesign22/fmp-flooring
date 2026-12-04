import { createCmsServicePage } from "@/lib/create-cms-service-page";

const { generateMetadata, Page } = createCmsServicePage("broadloom-carpet");

export { generateMetadata };
export default Page;

export const dynamic = "force-dynamic";