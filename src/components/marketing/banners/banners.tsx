import { Flag05, Mail01, Stars02 } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { CloseButton } from "@/components/base/buttons/close-button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icons";

export const BannerTextFieldDefault = () => {
    return (
        <div className="relative mx-2 mb-4 flex flex-col gap-4 rounded-xl bg-secondary_subtle p-4 shadow-lg ring-1 ring-primary ring-inset md:m-0 md:flex-row md:items-center md:gap-3 md:p-3">
            <div className="flex flex-1 items-center gap-4 md:w-0">
                <FeaturedIcon className="hidden md:flex" icon={Mail01} color="gray" theme="modern" size="lg" />
                <div className="flex flex-col gap-0.5 overflow-auto">
                    <p className="pr-8 text-md font-semibold text-secondary md:truncate md:pr-0">
                        Stay up to date with the latest news <span className="hidden md:inline">and updates</span>
                    </p>
                    <p className="text-md text-tertiary md:truncate">Lorem ipsum dolor sit amet consectetur odio nunc adipiscing viverra.</p>
                </div>
            </div>

            <div className="flex gap-2">
                <Form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const data = Object.fromEntries(new FormData(e.currentTarget));
                        console.log("Form data:", data);
                    }}
                    className="flex flex-1 flex-col gap-3 md:w-100 md:flex-row md:gap-4"
                >
                    <Input isRequired size="md" name="email" type="email" placeholder="Enter your email" wrapperClassName="flex-1" />
                    <Button type="submit" color="secondary" size="lg">
                        Subscribe
                    </Button>
                </Form>
                <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                    <CloseButton size="md" label="Dismiss" />
                </div>
            </div>
        </div>
    );
};

export const BannerTextFieldBrand = () => {
    return (
        <div className="relative mx-2 mb-4 flex flex-col gap-4 rounded-xl border-t border-brand_alt bg-brand-section_subtle p-4 shadow-lg md:m-0 md:flex-row md:items-center md:gap-3 md:border-t-0 md:border-b md:p-3">
            <div className="flex flex-1 items-center gap-4 md:w-0">
                <FeaturedIcon className="hidden md:flex" icon={Mail01} color="brand" theme="dark" size="lg" />
                <div className="flex flex-col gap-0.5 overflow-auto">
                    <p className="pr-8 text-md font-semibold text-primary_on-brand md:truncate md:pr-0">
                        Stay up to date with the latest news <span className="hidden md:inline">and updates</span>
                    </p>
                    <p className="text-md text-tertiary_on-brand md:truncate">Lorem ipsum dolor sit amet consectetur odio nunc adipiscing viverra.</p>
                </div>
            </div>

            <div className="flex gap-2">
                <Form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const data = Object.fromEntries(new FormData(e.currentTarget));
                        console.log("Form data:", data);
                    }}
                    className="flex flex-1 flex-col gap-3 md:w-100 md:flex-row md:gap-4"
                >
                    <Input
                        isRequired
                        size="md"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        inputClassName="border-white"
                        wrapperClassName="flex-1"
                    />
                    <Button type="submit" color="secondary" size="lg">
                        Subscribe
                    </Button>
                </Form>
                <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                    <CloseButton size="md" theme="dark" label="Dismiss" />
                </div>
            </div>
        </div>
    );
};

export const BannerSingleActionDefault = () => {
    return (
        <div className="relative mx-2 mb-4 flex flex-col gap-4 rounded-xl bg-secondary_subtle p-4 shadow-lg ring-1 ring-primary ring-inset md:m-0 md:flex-row md:items-center md:gap-3 md:p-3">
            <div className="flex flex-1 flex-col gap-4 md:w-0 md:flex-row md:items-center">
                <FeaturedIcon icon={Stars02} color="gray" theme="modern" size="lg" />

                <div className="flex flex-col gap-0.5 overflow-hidden lg:flex-row lg:gap-1.5">
                    <p className="text-md font-semibold text-secondary md:truncate">We've just announced our Series A!</p>
                    <p className="text-md text-tertiary md:truncate">Read about it from our CEO.</p>
                </div>
            </div>

            <div className="flex flex-col gap-2 md:flex-row">
                <Button href="#" color="secondary" size="lg">
                    Read update
                </Button>
                <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                    <CloseButton size="md" label="Dismiss" />
                </div>
            </div>
        </div>
    );
};

export const BannerSingleActionBrand = () => {
    return (
        <div className="relative mx-2 mb-4 flex flex-col gap-4 rounded-xl border-t border-brand_alt bg-brand-section_subtle p-4 shadow-lg md:m-0 md:flex-row md:items-center md:gap-3 md:border-t-0 md:border-b md:p-3">
            <div className="flex flex-1 flex-col gap-4 md:w-0 md:flex-row md:items-center">
                <FeaturedIcon icon={Stars02} color="brand" theme="dark" size="lg" />

                <div className="flex flex-col gap-0.5 overflow-hidden lg:flex-row lg:gap-1.5">
                    <p className="text-md font-semibold text-primary_on-brand md:truncate">We've just announced our Series A!</p>
                    <p className="text-md text-tertiary_on-brand md:truncate">Read about it from our CEO.</p>
                </div>
            </div>

            <div className="flex flex-col gap-2 md:flex-row">
                <Button href="#" color="secondary" size="lg" className="shadow-xs! ring-0">
                    Read update
                </Button>
                <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                    <CloseButton size="md" theme="dark" label="Dismiss" />
                </div>
            </div>
        </div>
    );
};

export const BannerDualActionDefault = () => {
    return (
        <div className="relative mx-2 mb-4 flex flex-col gap-4 rounded-xl bg-secondary_subtle p-4 shadow-lg ring-1 ring-primary ring-inset md:m-0 md:flex-row md:items-center md:gap-3 md:p-3">
            <div className="flex flex-1 flex-col gap-4 md:w-0 md:flex-row md:items-center">
                <FeaturedIcon className="hidden md:flex" icon={Flag05} color="gray" theme="modern" size="lg" />

                <div className="flex flex-col gap-0.5 overflow-hidden lg:flex-row lg:gap-1.5">
                    <p className="pr-8 text-md font-semibold text-secondary md:truncate md:pr-0">
                        We use third-party cookies in order to personalise your experience
                    </p>
                    <p className="text-md text-tertiary md:truncate">
                        Read our{" "}
                        <a
                            href="#"
                            className="rounded-sm underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                            Cookie Policy
                        </a>
                        .
                    </p>
                </div>
            </div>

            <div className="flex gap-2">
                <div className="flex w-full flex-col-reverse gap-3 md:flex-row">
                    <Button color="secondary" size="lg">
                        Decline
                    </Button>
                    <Button color="primary" size="lg">
                        Allow
                    </Button>
                </div>
                <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                    <CloseButton size="md" label="Dismiss" />
                </div>
            </div>
        </div>
    );
};

export const BannerDualActionBrand = () => {
    return (
        <div className="relative mx-2 mb-4 flex flex-col gap-4 rounded-xl border-t border-brand_alt bg-brand-section_subtle p-4 shadow-lg md:m-0 md:flex-row md:items-center md:gap-3 md:border-t-0 md:border-b md:p-3">
            <div className="flex flex-1 flex-col gap-4 md:w-0 md:flex-row md:items-center">
                <FeaturedIcon className="hidden md:flex" icon={Flag05} color="brand" theme="dark" size="lg" />

                <div className="flex flex-col gap-0.5 overflow-hidden lg:flex-row lg:gap-1.5">
                    <p className="pr-8 text-md font-semibold text-primary_on-brand md:truncate md:pr-0">
                        We use third-party cookies in order to personalise your experience
                    </p>
                    <p className="text-md text-tertiary_on-brand md:truncate">
                        Read our{" "}
                        <a
                            href="#"
                            className="rounded-sm underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                            Cookie Policy
                        </a>
                        .
                    </p>
                </div>
            </div>

            <div className="flex gap-2">
                <div className="flex w-full flex-col-reverse gap-3 md:flex-row">
                    <Button color="secondary" size="lg" className="shadow-xs! ring-0">
                        Decline
                    </Button>
                    <Button color="primary" size="lg">
                        Allow
                    </Button>
                </div>
                <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                    <CloseButton size="md" theme="dark" label="Dismiss" />
                </div>
            </div>
        </div>
    );
};

export const BannerSlimDefault = () => {
    return (
        <div className="relative mx-2 mb-4 flex items-center gap-4 rounded-xl bg-secondary_subtle p-4 shadow-lg ring-1 ring-primary ring-inset md:m-0 md:gap-3 md:px-12 md:py-4">
            <div className="flex w-0 flex-1 flex-col gap-0.5 md:flex-row md:justify-center md:gap-1.5 md:text-center">
                <p className="pr-8 text-md font-semibold text-secondary md:truncate md:pr-0">We've just launched a new feature!</p>
                <p className="text-md text-tertiary md:truncate">
                    Check out the{" "}
                    <a href="#" className="rounded-sm underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2">
                        new dashboard
                    </a>
                    .
                </p>
            </div>

            <div className="roght-2 absolute top-2 flex shrink-0 items-center justify-center md:right-3">
                <CloseButton size="md" label="Dismiss" />
            </div>
        </div>
    );
};

export const BannerSlimBrand = () => {
    return (
        <div className="relative mx-2 mb-4 flex items-center gap-4 rounded-xl border-t border-brand_alt bg-brand-section_subtle p-4 shadow-lg md:m-0 md:gap-3 md:border-t-0 md:border-b md:px-12 md:py-4">
            <div className="flex w-0 flex-1 flex-col gap-0.5 md:flex-row md:justify-center md:gap-1.5 md:text-center">
                <p className="pr-8 text-md font-semibold text-primary_on-brand md:truncate md:pr-0">We've just launched a new feature!</p>
                <p className="text-md text-tertiary_on-brand md:truncate">
                    Check out the{" "}
                    <a href="#" className="rounded-sm underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2">
                        new dashboard
                    </a>
                    .
                </p>
            </div>

            <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:right-3">
                <CloseButton size="md" theme="dark" label="Dismiss" />
            </div>
        </div>
    );
};

export const BannerTextFieldDefaultFullWidth = () => {
    return (
        <div className="relative border-t border-primary bg-secondary_subtle md:border-t-0 md:border-b">
            <div className="mx-auto flex max-w-container flex-col gap-4 p-4 md:flex-row md:items-center md:gap-3 md:px-8 md:py-3">
                <div className="flex flex-1 items-center gap-4 md:w-0">
                    <FeaturedIcon className="hidden md:flex" icon={Mail01} color="gray" theme="modern" size="lg" />

                    <div className="flex flex-col gap-0.5 overflow-auto">
                        <p className="pr-8 text-md font-semibold text-secondary md:truncate md:pr-0">
                            Stay up to date with the latest news <span className="hidden md:inline">and updates</span>
                        </p>
                        <p className="text-md text-tertiary md:truncate">Lorem ipsum dolor sit amet consectetur odio nunc adipiscing viverra.</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Form
                        onSubmit={(e) => {
                            e.preventDefault();
                            const data = Object.fromEntries(new FormData(e.currentTarget));
                            console.log("Form data:", data);
                        }}
                        className="flex flex-1 flex-col gap-3 md:w-100 md:flex-row md:gap-4"
                    >
                        <Input isRequired size="md" placeholder="Enter your email" wrapperClassName="flex-1" />
                        <Button type="submit" color="secondary" size="lg">
                            Subscribe
                        </Button>
                    </Form>
                    <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                        <CloseButton size="md" label="Dismiss" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BannerTextFieldBrandFullWidth = () => {
    return (
        <div className="relative border-t border-brand_alt bg-brand-section_subtle md:border-t-0 md:border-b md:border-brand">
            <div className="mx-auto flex max-w-container flex-col gap-4 p-4 md:flex-row md:items-center md:gap-3 md:px-8 md:py-3">
                <div className="flex flex-1 items-center gap-4 md:w-0">
                    <FeaturedIcon className="hidden md:flex" icon={Mail01} color="brand" theme="dark" size="lg" />

                    <div className="flex flex-col gap-0.5 overflow-auto">
                        <p className="pr-8 text-md font-semibold text-primary_on-brand md:truncate md:pr-0">
                            Stay up to date with the latest news <span className="hidden md:inline">and updates</span>
                        </p>
                        <p className="text-md text-tertiary_on-brand md:truncate">Lorem ipsum dolor sit amet consectetur odio nunc adipiscing viverra.</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Form
                        onSubmit={(e) => {
                            e.preventDefault();
                            const data = Object.fromEntries(new FormData(e.currentTarget));
                            console.log("Form data:", data);
                        }}
                        className="flex flex-1 flex-col gap-3 md:w-100 md:flex-row md:gap-4"
                    >
                        <Input isRequired size="md" placeholder="Enter your email" inputClassName="border-white" wrapperClassName="flex-1" />
                        <Button type="submit" color="secondary" size="lg" className="shadow-xs! ring-0">
                            Subscribe
                        </Button>
                    </Form>
                    <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                        <CloseButton size="md" theme="dark" label="Dismiss" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BannerSingleActionDefaultFullWidth = () => {
    return (
        <div className="relative border-t border-primary bg-secondary_subtle md:border-t-0 md:border-b">
            <div className="mx-auto flex max-w-container flex-col gap-4 p-4 md:flex-row md:items-center md:gap-3 md:px-8 md:py-3">
                <div className="flex flex-1 flex-col gap-4 md:w-0 md:flex-row md:items-center">
                    <FeaturedIcon icon={Stars02} color="gray" theme="modern" size="lg" />

                    <div className="flex flex-col gap-0.5 overflow-hidden lg:flex-row lg:gap-1.5">
                        <p className="text-md font-semibold text-secondary md:truncate">We've just announced our Series A!</p>
                        <p className="text-md text-tertiary md:truncate">Read about it from our CEO.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2 md:flex-row">
                    <Button href="#" color="secondary" size="lg">
                        Read update
                    </Button>
                    <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                        <CloseButton size="md" label="Dismiss" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BannerSingleActionBrandFullWidth = () => {
    return (
        <div className="relative border-t border-brand_alt bg-brand-section_subtle md:border-t-0 md:border-b md:border-brand">
            <div className="mx-auto flex max-w-container flex-col gap-4 p-4 md:flex-row md:items-center md:gap-3 md:px-8 md:py-3">
                <div className="flex flex-1 flex-col gap-4 md:w-0 md:flex-row md:items-center">
                    <FeaturedIcon icon={Stars02} color="brand" theme="dark" size="lg" />

                    <div className="flex flex-col gap-0.5 overflow-hidden lg:flex-row lg:gap-1.5">
                        <p className="text-md font-semibold text-primary_on-brand md:truncate">We've just announced our Series A!</p>
                        <p className="text-md text-tertiary_on-brand md:truncate">Read about it from our CEO.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2 md:flex-row">
                    <Button href="#" color="secondary" size="lg" className="shadow-xs! ring-0">
                        Read update
                    </Button>
                    <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                        <CloseButton size="md" theme="dark" label="Dismiss" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BannerDualActionDefaultFullWidth = () => {
    return (
        <div className="relative border-t border-primary bg-secondary_subtle md:border-t-0 md:border-b">
            <div className="mx-auto flex max-w-container flex-col gap-4 p-4 md:flex-row md:items-center md:gap-3 md:px-8 md:py-3">
                <div className="flex flex-1 flex-col gap-4 md:w-0 md:flex-row md:items-center">
                    <FeaturedIcon className="hidden md:flex" icon={Flag05} color="gray" theme="modern" size="lg" />

                    <div className="flex flex-col gap-0.5 overflow-hidden lg:flex-row lg:gap-1.5">
                        <p className="pr-8 text-md font-semibold text-secondary md:truncate md:pr-0">
                            We use third-party cookies in order to personalise your experience
                        </p>
                        <p className="text-md text-tertiary md:truncate">
                            Read our{" "}
                            <a
                                href="#"
                                className="rounded-sm underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                Cookie Policy
                            </a>
                            .
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <div className="flex w-full flex-col-reverse gap-3 md:flex-row">
                        <Button color="secondary" size="lg">
                            Decline
                        </Button>
                        <Button color="primary" size="lg">
                            Allow
                        </Button>
                    </div>
                    <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                        <CloseButton size="md" label="Dismiss" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BannerDualActionBrandFullWidth = () => {
    return (
        <div className="relative border-t border-brand_alt bg-brand-section_subtle md:border-t-0 md:border-b md:border-brand">
            <div className="mx-auto flex max-w-container flex-col gap-4 p-4 md:flex-row md:items-center md:gap-3 md:px-8 md:py-3">
                <div className="flex flex-1 flex-col gap-4 md:w-0 md:flex-row md:items-center">
                    <FeaturedIcon className="hidden md:flex" icon={Flag05} color="brand" theme="dark" size="lg" />

                    <div className="flex flex-col gap-0.5 overflow-hidden lg:flex-row lg:gap-1.5">
                        <p className="pr-8 text-md font-semibold text-primary_on-brand md:truncate md:pr-0">
                            We use third-party cookies in order to personalise your experience
                        </p>
                        <p className="text-md text-tertiary_on-brand md:truncate">
                            Read our{" "}
                            <a
                                href="#"
                                className="rounded-sm underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                Cookie Policy
                            </a>
                            .
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <div className="flex w-full flex-col-reverse gap-3 md:flex-row">
                        <Button color="secondary" size="lg" className="shadow-xs! ring-0">
                            Decline
                        </Button>
                        <Button color="primary" size="lg">
                            Allow
                        </Button>
                    </div>
                    <div className="absolute top-2 right-2 flex shrink-0 items-center justify-center md:static">
                        <CloseButton size="md" theme="dark" label="Dismiss" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BannerSlimDefaultFullWidth = () => {
    return (
        <div className="relative border-b border-primary bg-secondary_subtle">
            <div className="p-4 md:py-3.5">
                <div className="flex flex-col gap-0.5 md:flex-row md:justify-center md:gap-1.5 md:text-center">
                    <p className="pr-8 text-md font-semibold text-secondary md:truncate md:pr-0">We've just launched a new feature!</p>
                    <p className="text-md text-tertiary md:truncate">
                        Check out the{" "}
                        <a
                            href="#"
                            className="rounded-sm underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                            new dashboard
                        </a>
                        .
                    </p>
                </div>
            </div>
            <div className="absolute top-2 right-2 md:top-1.5 md:right-2">
                <CloseButton size="md" label="Dismiss" />
            </div>
        </div>
    );
};

export const BannerSlimBrandFullWidth = () => {
    return (
        <div className="relative border-b border-brand_alt bg-brand-section_subtle md:border-brand">
            <div className="p-4 md:py-3.5">
                <div className="flex flex-col gap-0.5 md:flex-row md:justify-center md:gap-1.5 md:text-center">
                    <p className="pr-8 text-md font-semibold text-primary_on-brand md:truncate md:pr-0">We've just launched a new feature!</p>
                    <p className="text-md text-tertiary_on-brand md:truncate">
                        Check out the{" "}
                        <a
                            href="#"
                            className="rounded-sm underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                            new dashboard
                        </a>
                        .
                    </p>
                </div>
            </div>
            <div className="absolute top-2 right-2 md:top-1.5 md:right-2">
                <CloseButton size="md" theme="dark" label="Dismiss" />
            </div>
        </div>
    );
};
