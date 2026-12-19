import { getProducts } from "@/packages/lib/product/service";
import { Header } from "@/packages/ui/Header";
import { CircleUserRoundIcon, EarthIcon, SendHorizonalIcon, XIcon } from "lucide-react";
import { OnboardingOptionsContainer } from "../../../../components/OnboardingOptionsContainer";
import { Button } from "@/packages/ui/Button";

interface ChannelPageProps {
  params: Promise<{
    organizationId: string;
  }>;
}

const Page = async ({ params }: ChannelPageProps) => {
    const { organizationId } = await params;
    const channelOptions = [
        {
        title: "Public website",
        description: "Display surveys on public websites, well timed and targeted.",
        icon: EarthIcon,
        iconText: "Built for scale",
        href: `/organizations/${organizationId}/products/new/industry?channel=website`,
        },
        {
        title: "App with sign up",
        description: "Run highly targeted surveys with any user cohort.",
        icon: CircleUserRoundIcon,
        iconText: "Enrich user profiles",
        href: `/organizations/${organizationId}/products/new/industry?channel=app`,
        },
        {
        channel: "link",
        title: "Anywhere online",
        description: "Create link and email surveys, reach your people anywhere.",
        icon: SendHorizonalIcon,
        iconText: "100% custom branding",
        href: `/organizations/${organizationId}/products/new/industry?channel=link`,
        },
    ];

    // const products = await getProducts(organizationId);

    return (
        <div className="flex min-h-full min-w-full flex-col items-center justify-center space-y-12">
            <Header 
                title="Where do you want to form people?"
                subtitle="Get started with proven best practices"
            />
            <OnboardingOptionsContainer options={channelOptions} />
            
        </div>
    )
};

export default Page;