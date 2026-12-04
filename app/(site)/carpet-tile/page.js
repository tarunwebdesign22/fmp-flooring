import { createCmsServicePage } from "@/lib/create-cms-service-page";

const { generateMetadata, Page } = createCmsServicePage("carpet-tile");

export { generateMetadata };
export default Page;

export const dynamic = "force-dynamic";