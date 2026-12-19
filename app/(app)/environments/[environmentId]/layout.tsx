import { authOptions } from "@/packages/lib/authOptions";
import { getServerSession } from "next-auth";
import { PosthogIdentify } from "../[environmentId]/components/PosthogIdentify";
import { ToasterClient } from "@/packages/ui/ToasterClient";
import { redirect } from "next/navigation";
import { EnvironmentLayout } from "../[environmentId]/components/EnvironmentLayout";

type EnvLayoutProps = {
    children: React.ReactNode;
    params: Promise<{
        environmentId: string;
    }>;
};

const EnvLayout = async ({ children, params }: EnvLayoutProps) => {
    const session = await getServerSession(authOptions);
    if (!session) {
        return redirect("/auth/login");
    }

    const { environmentId } = await params;
    return (
        <>
            <PosthogIdentify 
                session={session}
                environmentId={environmentId}
            />
            <ToasterClient />
            <EnvironmentLayout environmentId={environmentId}>
                {children}
            </EnvironmentLayout>
        </>
    )
};

export default EnvLayout;