import { ZId } from "@/packages/types/environment";
import { cache } from "../cache";
import { validateInputs } from "../utils/validate";
import { getOrganizationsByUserId } from "./service";
import { err } from "@/packages/types/errorHandlers";
import { organizationCache } from "./cache";

export const canuserAccessOrganization = (userId: string, organizationId: string): Promise<boolean> =>
    cache(
        async () => {
            validateInputs([userId, ZId], [organizationId, ZId]);

            try {
                const userOrganizations = await getOrganizationsByUserId(userId);

                const givenOrgnizationExists = userOrganizations.filter(
                    (organization) => (organization.id = organizationId)
                );
                if (!givenOrgnizationExists) {
                    return false;
                }
                return true;
            } catch (error) {
                throw error;
            }
        },
        [`canUserAccessOrganization-${userId}-${organizationId}`],
        {
        tags: [organizationCache.tag.byId(organizationId)],
        }
    )();