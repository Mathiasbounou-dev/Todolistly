import {
    CheckItemText,
    PricingTierCardCallout
} from "@/components/marketing/pricing-sections/base-components/pricing-tier-card";
import { ReactNode, useState } from "react";
import { TabList, Tabs } from "@/components/application/tabs/tabs";
import { Button } from "@/components/base/buttons/button";
import { Badge } from "@/components/base/badges/badges";

export const PricingSimpleCallOut = () => {
    const plans = [
        {
            title: "Basic plan",
            subtitle: "$10/mth",
            description: "Billed annually.",
            secondAction: "Chat to sales",
            callOut: "Most popular",
            features: [
                "Access to all basic features",
                "Basic reporting and analytics",
                "Up to 10 individual users",
                "20 GB individual data",
                "Basic chat and email support",
            ],
            hasCallout: true,
        },
        {
            title: "Business plan",
            subtitle: "$20/mth",
            description: "Billed annually.",
            secondAction: "Chat to sales",
            features: [
                "200+ integrations",
                "Advanced reporting and analytics",
                "Up to 20 individual users",
                "40 GB individual data",
                "Priority chat and email support",
            ],
        },
        {
            title: "Enterprise plan",
            subtitle: "$40/mth",
            description: "Billed annually.",
            secondAction: "Chat to sales",
            features: [
                "Advanced custom fields",
                "Audit log and data history",
                "Unlimited individual users",
                "Unlimited individual data",
                "Personalized + priority service",
            ],
        },
    ];

    return (
        <section className="bg-primary py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <div className="flex w-full max-w-3xl flex-col">
                    <p className="text-sm font-semibold text-brand-secondary md:text-md">Pricing</p>
                    <h2 className="mt-3 text-display-md font-semibold text-primary md:text-display-lg">Simple, transparent pricing</h2>
                    <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl">
                        We believe Untitled should be accessible to all companies, no matter the size.
                    </p>
                </div>

                <div className="mt-16 grid w-full grid-cols-1 gap-4 md:mt-24 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
                    {plans.map((plan) => (
                        <PricingTierCardCallout key={plan.title} {...plan} checkItemTextColor="success" />
                    ))}
                </div>
            </div>
        </section>
    );
};

const PricingTierCardDualAction = (props: {
    title: string;
    description?: string;
    contentTitle: string;
    contentDescription: ReactNode;
    badge?: string;
    price: string;
    features: string[];
    className?: string;
}) => (
    <div key={props.title} className="flex flex-col overflow-hidden rounded-2xl bg-primary shadow-lg ring-1 ring-secondary_alt">
        <div className="flex flex-col p-6 pb-8 md:p-8">
            <div className="flex justify-between">
                <span className="text-lg font-semibold text-tertiary">{props.title}</span>
                {props.badge && (
                    <Badge size="lg" type="pill-color" color="brand">
                        {props.badge}
                    </Badge>
                )}
            </div>

            <div className="mt-4 flex items-end gap-1">
                <p className="text-display-lg font-semibold text-primary md:text-display-xl">{props.price}</p>
                <span className="pb-2 text-md font-medium text-tertiary">par mois</span>
            </div>

            <p className="mt-4 text-md text-tertiary">{props.description}</p>

            <div className="mt-8 flex flex-col gap-3 self-stretch">
                <Button size="xl">Commencer</Button>
                <Button color="secondary" size="xl">
                    Demander une démo
                </Button>
            </div>
        </div>

        <div className="flex flex-col gap-6 px-6 pt-8 pb-10 ring-1 ring-secondary md:px-8">
            <div>
                <p className="text-md font-semibold text-primary uppercase">{props.contentTitle}</p>
                <p className="mt-1 text-md text-tertiary">{props.contentDescription}</p>
            </div>
            <ul className="flex flex-col gap-4">
                {props.features.map((feat) => (
                    <CheckItemText key={feat} iconStyle="outlined" color="primary" text={feat} />
                ))}
            </ul>
        </div>
    </div>
);

export const PricingDualAction = () => {
    const [selectedPlan, setSelectedPlan] = useState("monthly");

    const plans = [
        {
            title: "Plan Gratuit",
            price: selectedPlan === "monthly" ? "0€" : "0€",
            description: "Parfait pour découvrir Carteo",
            badge: "Gratuit",
            contentTitle: "FONCTIONNALITÉS",
            contentDescription: (
                <>
                    Idéal pour <span className="text-md font-semibold">découvrir</span> la plateforme
                </>
            ),
            features: [
                "5 cartes par mois",
                "1 projet actif",
                "Templates de base",
                "Support par email",
                "Qualité standard",
            ],
        },
        {
            title: "Plan Établissement",
            price: selectedPlan === "monthly" ? "29€" : "24€",
            description: "Idéal pour écoles et associations.",
            contentTitle: "FONCTIONNALITÉS",
            contentDescription: (
                <>
                    Tout du <span className="text-md font-semibold">plan Gratuit</span> plus...
                </>
            ),
            features: [
                "200 cartes par mois",
                "Projets illimités",
                "Tous les templates",
                "Import CSV/Excel",
                "Support prioritaire",
            ],
        },
        {
            title: "Plan Académie",
            price: selectedPlan === "monthly" ? "99€" : "82€",
            description: "Pour les grands établissements.",
            contentTitle: "FONCTIONNALITÉS",
            contentDescription: (
                <>
                    Tout du <span className="text-md font-semibold">plan Établissement</span> plus...
                </>
            ),
            features: [
                "1000 cartes par mois",
                "Multi-établissements",
                "Templates personnalisés",
                "API access",
                "Account manager dédié",
            ],
        },
    ];

    return (
        <section className="bg-primary py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
                    <span className="text-sm font-semibold text-brand-secondary md:text-md">Tarifs</span>

                    <h2 className="mt-3 text-display-md font-semibold text-primary md:text-display-lg">Des plans adaptés à chaque besoin</h2>
                    <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl">
                        Carteo s'adapte à tous les établissements, de l'école primaire à l'université en passant par les associations.
                    </p>
                    <Tabs selectedKey={selectedPlan} onSelectionChange={(item) => setSelectedPlan(item as string)} className="w-full md:w-auto">
                        <TabList
                            type="button-border"
                            size="md"
                            items={[
                                { id: "monthly", label: "Facturation mensuelle" },
                                { id: "annually", label: "Facturation annuelle" },
                            ]}
                            className="mt-8 w-full md:mt-12 md:w-auto [&_[role=tab]]:flex-1"
                        />
                    </Tabs>
                </div>

                <div className="mt-16 grid w-full grid-cols-1 items-end gap-4 md:mt-24 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
                    {plans.map((plan) => (
                        <PricingTierCardDualAction key={plan.title} {...plan} />
                    ))}
                </div>
            </div>
        </section>
    );
};