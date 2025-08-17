import { useState, ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "@untitledui/icons";
import type { Transition, Variants } from "motion/react";
import { AnimatePresence, motion } from "motion/react";
import { RatingStars } from "@/components/foundations/rating-stars";
import { LogoMark } from "./logomark";

const variants: Variants = {
    enter: (direction: number) => ({
        x: direction > 0 ? 500 : -500,
        opacity: 0,
    }),
    center: {
        x: 0,
        zIndex: 1,
        opacity: 1,
    },
    exit: (direction: number) => ({
        x: direction < 0 ? 500 : -500,
        zIndex: 0,
        opacity: 0,
    }),
};

const wrap = (min: number, max: number, v: number) => {
    const rangeSize = max - min;
    return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface Review {
    quote: string;
    name: string;
    title: string;
    company: string;
    rating: number;
    image: string;
}

interface AuthSplitQuoteLayoutProps {
    children: ReactNode;
    reviews?: Review[];
    backgroundImage?: string;
}

const defaultReviews: Review[] = [
    {
        quote: "M-School a révolutionné notre gestion éducative. Nous pouvons maintenant organiser nos cours plus efficacement et offrir une meilleure expérience d'apprentissage.",
        name: "Sophie Dubois",
        title: "Directrice Pédagogique",
        company: "École Primaire Saint-Martin",
        rating: 5,
        image: "/avatars/teacher-1.jpg",
    },
    {
        quote: "J'adore la simplicité de M-School et le support client réactif. Nous ne pouvons plus imaginer travailler sans cette plateforme.",
        name: "Marie Laurent",
        title: "Responsable Pédagogique",
        company: "Lycée Technique",
        rating: 5,
        image: "/avatars/teacher-2.jpg",
    },
    {
        quote: "Nous avons vraiment accéléré notre flux de travail avec M-School et nous ne reviendrons pas en arrière. Nous sommes très satisfaits !",
        name: "Jean Dupont",
        title: "Directeur",
        company: "Collège Moderne",
        rating: 5,
        image: "/avatars/director.jpg",
    },
];

export const AuthSplitQuoteLayout = ({ children, reviews = defaultReviews, backgroundImage }: AuthSplitQuoteLayoutProps) => {
    const [{ page, direction, count }, setPage] = useState({ page: 0, direction: 0, count: 0 });

    const currentReview = wrap(0, reviews.length, page);

    const navigate = (direction: number) => {
        setPage({ page: page + direction, direction, count: count + 1 });
    };

    const transition: Transition = { type: "tween", duration: 0.8, ease: [0.8, 0, 0.2, 1] };

    return (
        <section className="grid min-h-screen grid-cols-1 bg-primary lg:grid-cols-2">
            <div className="flex flex-1 justify-center bg-primary px-4 py-12 md:items-center md:px-8">
                <div className="flex w-full flex-col gap-8 sm:max-w-90">
                    <div className="flex flex-col items-center justify-center gap-6 text-center">
                        <LogoMark size="lg" className="max-lg:hidden" />
                        <LogoMark size="md" className="lg:hidden" />
                    </div>
                    
                    {children}
                </div>
            </div>

            <div className="relative hidden flex-1 overflow-hidden py-6 pr-6 lg:flex">
                <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-[20px]">
                    {/* Image de fond principale si fournie, sinon image du témoignage */}
                    <img
                        src={backgroundImage || reviews[currentReview].image}
                        className="absolute inset-0 size-full object-cover"
                        alt={backgroundImage ? "Background" : "Portrait of person providing testimonial"}
                    />
                    
                    {/* Si on a une image de fond, on peut ajouter l'image du témoignage en overlay */}
                    {backgroundImage && (
                        <img
                            src={reviews[currentReview].image}
                            className="absolute bottom-8 right-8 size-16 rounded-full object-cover ring-2 ring-white/20"
                            alt="Portrait of person providing testimonial"
                        />
                    )}
                    <div className="z-10 rounded-b-[20px] bg-linear-to-t from-black/40 to-black/0 pt-24">
                        <div className="relative flex flex-col gap-8 rounded-b-[20px] bg-alpha-white/30 p-8 pt-[31px] backdrop-blur-[10px] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-alpha-white/30">
                            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                                <motion.q
                                    key={count}
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ ...transition, delay: 0.02 }}
                                    className="text-display-sm font-semibold text-balance text-white"
                                >
                                    {reviews[currentReview].quote}
                                </motion.q>
                            </AnimatePresence>

                            <div className="flex flex-col gap-3">
                                <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                                    <motion.div
                                        key={count}
                                        custom={direction}
                                        variants={variants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ ...transition, delay: 0.04 }}
                                        className="flex flex-row justify-between gap-4"
                                    >
                                        <p className="text-xl font-semibold whitespace-nowrap text-white md:text-display-xs">
                                            {reviews[currentReview].name}
                                        </p>

                                        <RatingStars className="hidden gap-1 md:flex" starClassName="text-fg-white" />
                                    </motion.div>
                                </AnimatePresence>

                                <div className="flex flex-row justify-between gap-3">
                                    <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                                        <motion.div
                                            key={count}
                                            custom={direction}
                                            variants={variants}
                                            initial="enter"
                                            animate="center"
                                            exit="exit"
                                            transition={{ ...transition, delay: 0.05 }}
                                            className="flex w-full flex-col gap-1"
                                        >
                                            <p className="text-md font-semibold text-white">
                                                {reviews[currentReview].title}
                                            </p>
                                            <p className="text-sm font-medium text-white">
                                                {reviews[currentReview].company}
                                            </p>
                                        </motion.div>
                                    </AnimatePresence>

                                    <div className="flex gap-8">
                                        <button
                                            aria-label="Previous review"
                                            onClick={() => navigate(-1)}
                                            className="group flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/50 outline-focus-ring transition duration-100 ease-linear hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 md:size-14"
                                        >
                                            <ArrowLeft className="size-5 text-fg-white transition-inherit-all group-hover:opacity-70 md:size-6" />
                                        </button>
                                        <button
                                            aria-label="Next review"
                                            onClick={() => navigate(1)}
                                            className="group flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/50 outline-focus-ring transition duration-100 ease-linear hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 md:size-14"
                                        >
                                            <ArrowRight className="size-5 text-fg-white transition-inherit-all group-hover:opacity-70 md:size-6" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};