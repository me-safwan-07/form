import { redirect } from "next/navigation"

type PageProps = {
    params: Promise<{
        environmentId: string;
        formId: string;
    }>;
};

const Page = async ({ params }: PageProps) => {
    const { environmentId, formId } = await params;
    return redirect(`/environments/${environmentId}/forms/${formId}/summary`);
};

export default Page;