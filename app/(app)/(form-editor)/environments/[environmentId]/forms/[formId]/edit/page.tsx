import { authOptions } from "@/packages/lib/authOptions";
import { getEnvironment } from "@/packages/lib/environment/service";
import { getForm } from "@/packages/lib/form/service"
import { getProductByEnvironmentId } from "@/packages/lib/product/service";
import { ErrorComponent } from "@/packages/ui/ErrorComponent";
import { getServerSession } from "next-auth";
import { FormEditor } from "./components/FormEditor";

type Params = Promise<{
    formId: string;
    environmentId: string;
}>

export const generateMetadata = async ({ params }: { params: Params }) => {
    const { formId } = await params;
    const form = await getForm(formId);
    return {
        title: form?.name ? `${form?.name} | Editor` : "Editor",
    };
};

const Page = async (params: Params) => {
    const { formId, environmentId } = await params;
    const [
        form,
        product,
        environment,
        session,
    ] =  await Promise.all([
        getForm(formId),
        getProductByEnvironmentId(environmentId),
        getEnvironment(environmentId),
        getServerSession(authOptions),
    ]);

    if (!session) {
        throw new Error("Session not found");
    }

    if (
        !form ||
        !environment ||
        !product
    ) {
        return <ErrorComponent />
    }

    return (
        <FormEditor 
            form={form}
            product={product}
            environment={environment}
        />
    )
}

export default Page;