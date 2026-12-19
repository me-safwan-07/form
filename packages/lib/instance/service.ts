import { Prisma } from "@prisma/client";
import { cache } from "../cache";
import { DatabaseError } from "@/packages/types/errors";
import { organizationCache } from "../organization/cache";
import { prisma } from "@/packages/database/client";
import { userCache } from "../user/cache";

export const getIsFreshInstance = (): Promise<boolean> =>
    cache(
        async () => {
            try {
                const userCount = await prisma.user.count();
                return userCount === 0
            } catch (error) {
                if (error instanceof Prisma.PrismaClientKnownRequestError) {
                    throw new DatabaseError(error.message);
                }
                throw error;
            }
        },
        ["getIsFreshInstance"],
        { tags: [userCache.tag.byCount()] }
    )()

export const gethasNoOrganizations = (): Promise<boolean> =>
    cache(
        async () => {
            try {
                const organizationCount = await prisma.organization.count();
                return organizationCount === 0
            } catch (error) {
                if (error instanceof Prisma.PrismaClientKnownRequestError) {
                    throw new DatabaseError(error.message);
                }
                throw error;
            }
        },
        ["gethasNoOrganizations"],
        { tags: [organizationCache.tag.byCount()] }
    )();