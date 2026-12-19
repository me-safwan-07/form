import { PosthogIdentify } from "@/app/(app)/environments/[environmentId]/components/PosthogIdentify";
import { authOptions } from "@/packages/lib/authOptions"
import { getMembershipByUserIdOrganizationId } from "@/packages/lib/membership/service";
import { canuserAccessOrganization } from "@/packages/lib/organization/auth";
import { getOrganization } from "@/packages/lib/organization/service";
import { AuthorizationError } from "@/packages/types/errors";
import { ToasterClient } from "@/packages/ui/ToasterClient";
import { getServerSession } from "next-auth"
import { notFound, redirect } from "next/navigation";

type Props = {
    children: React.ReactNode;
    params: Promise<{ organizationId: string }>;
};

const ProductOnboardingLayout = async ({ children, params }: Props ) => {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return redirect(`/auth/login`);
    }

    const { organizationId } = await params;
    const isAuthorized = await canuserAccessOrganization(session.user.id, organizationId);
    if (!isAuthorized) {
        throw AuthorizationError;
    }

    const membership = await getMembershipByUserIdOrganizationId(session.user.id, organizationId);
    if (!membership || membership.role === 'viewer') return notFound();

    const organization = await getOrganization(organizationId);
    if (!organization) {
        throw new Error("Organization not found");
    };

    return (
        <div className="flex-1 bg-slate-50">
            <PosthogIdentify 
                session={session}
                organizationId={organization.id}
                organizationName={organization.name}
                organizationBilling={organization.billing}
            />
            <ToasterClient />
            {children}
        </div>
    );
};

export default ProductOnboardingLayout;