import { PosthogIdentify } from "@/app/(app)/environments/[environmentId]/components/PosthogIdentify";
import { authOptions } from "@/packages/lib/authOptions"
import { getEnvironment } from "@/packages/lib/environment/service";
import { ToasterClient } from "@/packages/ui/ToasterClient";
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation";

type EnvironmentProps = {
    children: React.ReactNode;
    params: Promise<{
        environmentId: string;
    }>;
}

const EnvLayout = async ({ children, params }: EnvironmentProps) => {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return redirect(`/auth/login`);
    }

    const { environmentId } = await params;
    
    const environment = await getEnvironment(environmentId);

    if (!environment) {
        throw new Error("Environment not found");
    }

    return (
        <>
            <PosthogIdentify 
                session={session}
                environmentId={environmentId}
            />
            <ToasterClient />
            <div className="flex h-screen flex-col">
                <div className="h-full overflow-y-auto bg-slate-50">{children}</div>
            </div>
        </>
    );
};

export default EnvLayout;