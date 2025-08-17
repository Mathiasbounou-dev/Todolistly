export const MetricsMinimalCenteredText = () => {
    return (
        <section className="bg-primary py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <div className="grid gap-x-4 gap-y-8 border-secondary md:grid-cols-2 md:border-y md:py-16 lg:grid-cols-4">
                    {[
                        { title: "400+", subtitle: "Projects completed" },
                        { title: "600%", subtitle: "Return on investment" },
                        { title: "10k", subtitle: "Global downloads" },
                        { title: "200+", subtitle: "5-star reviews" },
                    ].map((item) => (
                        <div key={item.title} className="flex flex-1 flex-col gap-3 text-center">
                            <p className="text-display-lg font-semibold text-primary md:text-display-xl">{item.title}</p>
                            <p className="text-lg font-semibold text-primary">{item.subtitle}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
