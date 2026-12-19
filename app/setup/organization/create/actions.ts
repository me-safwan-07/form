'use server';

import { Organization } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/packages/lib/authOptions";
import { AuthorizationError, OperationNotAllowedError } from "@/packages/types/errors";
import { gethasNoOrganizations } from "@/packages/lib/instance/service";
import { createMembership } from "@/packages/lib/membership/service";
import { createOrganization } from "@/packages/lib/organization/service";
import { createProduct } from "@/packages/lib/product/service";
import { TUserNotificationSettings } from "@/packages/types/user";
import { updateUser } from "@/packages/lib/user/service";

export const createOrganizationAction = async (organizationName: string):Promise<Organization> => {
    const session = await getServerSession(authOptions);
    if (!session) throw new AuthorizationError("Not authenticated");
    
    const newOrganization = await createOrganization({
        name: organizationName,
    });

    await createMembership(newOrganization.id, session.user.id, {
        role: "owner",
        accepted: true,
    });

    const product = await createProduct(newOrganization.id, {
        name: "My Product",
    });

    const updatedNotifcationSettings: TUserNotificationSettings = {
        ...session.user.notificationSettings,
        alert: {
            ...session.user.notificationSettings?.alert,
        },
        weeklySummary: {
            ...session.user.notificationSettings?.weeklySummary,
            [product.id]: true,
        },
        // unsubscribedOrganizationIds: Array.from(
        //     new Set([...(session.user.notificationSettings?.unsubscribedOrganizationIds || []), newOrganization.id])
        // )
    };

    await updateUser(session.user.id, {
        notificationSettings: updatedNotifcationSettings,
    });

    return newOrganization;
};