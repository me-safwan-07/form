import type { Session } from "next-auth";
import { getServerSession } from "next-auth";
import { authOptions } from "@/packages/lib/authOptions";
import { getIsFreshInstance } from "@/packages/lib/instance/service";
import { redirect } from "next/navigation";
import { ClientLogout } from "@/packages/ui/ClientLogout";
import { TEnvironment } from "@/packages/types/environment";
import { getFirstEnvironmentByUserId } from "@/packages/lib/environment/service";
import { getOrganizationsByUserId } from "@/packages/lib/organization/service";

const Page = async () => {
  const session: Session | null = await getServerSession(authOptions);
  const isFreshInstance = await getIsFreshInstance();
  
  if (!session) {
    if (isFreshInstance) {
      return <WelcomeComponents />;
    } else {
      redirect("/auth/login");
    }
  }

  if (!session?.user) {
    return <ClientLogout />;
  }

  let environment: TEnvironment | null = null;
  try {
    environment = await getFirstEnvironmentByUserId(session?.user.id);
  } catch (error) {
    console.error(`error getting environment: ${error}`);
  }

  const userOrganizations = await getOrganizationsByUserId(session.user.id);

  if (userOrganizations.length === 0) {
    return redirect("/setup/organization/create");
  }

  if (!environment) {
    console.error("Failed to get first environment of user");
    return redirect(`/organizations/${userOrganizations[0].id}/products/new/channel`);
  }

  return redirect(`/environments/${environment.id}`);
};

export default Page;

const WelcomeComponents = () => {
  return (
    <div className="flex h-dvh w-full flex-col items-center justify-center bg-white">
      <h1 className="mb-4 text-4xl font-bold text-gray-900">Welcome to Playform</h1>
      <p className="mb-8 text-lg text-gray-700">Your platform for building and deploying form applications.</p>
      <a
        href="/auth/login"
        className="rounded bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Get Started
      </a>
    </div>
  )
}