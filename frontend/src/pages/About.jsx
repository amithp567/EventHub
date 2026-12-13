import { useState } from "react";
import {
    CalendarDays,
    Ticket,
    ShieldCheck,
    Search,
    Users,
    ChevronDown,
    Sparkles,
    Clock
} from "lucide-react";

const About = () => {
    const [activeFaq, setActiveFaq] = useState(0);

    const features = [
        {
            icon: Search,
            title: "Discover Events",
            description: "Explore concerts, conferences, workshops, sports and other exciting events."
        },
        {
            icon: Ticket,
            title: "Easy Booking",
            description: "Book your seats in just a few steps with a simple booking experience."
        },
        {
            icon: ShieldCheck,
            title: "Secure Bookings",
            description: "Manage your bookings and keep track of your event reservations."
        },
        {
            icon: Clock,
            title: "Save Time",
            description: "Find event details, available seats, dates and venues in one place."
        }
    ];

    const steps = [
        {
            number: "01",
            title: "Explore Events",
            description: "Browse available events and discover something you love."
        },
        {
            number: "02",
            title: "Choose Your Seats",
            description: "Select the number of seats you want to reserve."
        },
        {
            number: "03",
            title: "Confirm Booking",
            description: "Complete your booking and view it anytime in My Bookings."
        }
    ];

    const faqs = [
        {
            question: "What is EventHub?",
            answer: "EventHub is an event discovery and booking platform where users can explore events, check availability and reserve seats."
        },
        {
            question: "How can I book an event?",
            answer: "Browse the available events, open an event you like, select the number of seats and confirm your booking."
        },
        {
            question: "Where can I view my bookings?",
            answer: "After logging in, visit the My Bookings page to view your booking details and current booking status."
        },
        {
            question: "Can I cancel my booking?",
            answer: "Yes. You can cancel an eligible confirmed booking from the My Bookings page using the Cancel Booking option."
        },
        {
            question: "Do I need an account to book events?",
            answer: "Yes. You need to register and log in to your EventHub account before booking an event."
        },
        {
            question: "How can I become an event administrator?",
            answer: "Event management access is restricted to authorized administrators. Contact the platform administrator for access."
        }
    ];

    return (
        <div className="min-h-screen bg-background">

            {/* Hero */}
            <section className="relative overflow-hidden bg-navy px-5 py-20 text-white sm:px-8 lg:py-28">
                <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="max-w-3xl">

                        <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Every event has a story.
                            <span className="block text-blue-300">
                                Be part of it.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                            EventHub makes discovering and booking events easier.
                            Find experiences you love, reserve your seats and
                            make every moment memorable.
                        </p>

                        <a
                            href="/"
                            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-navy 
                            transition hover:bg-blue-50"
                        >
                            Explore Events
                            <CalendarDays size={17} />
                        </a>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="px-5 py-20 sm:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Who We Are
                        </p>

                        <h2 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                            Making event experiences simple and accessible.
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
                            EventHub is designed to bring event discovery and
                            booking together in one convenient platform.
                            Whether you are interested in music, technology,
                            sports or learning experiences, we help you find
                            events that match your interests.
                        </p>

                        <p className="mt-4 text-sm leading-8 text-muted sm:text-base">
                            Our goal is to provide a smooth experience from
                            discovering an event to managing your reservation,
                            so you can focus on enjoying the experience.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="overflow-hidden rounded-2xl bg-slate-200">
                            <img
                                src="/images/event.jpeg"
                                alt="Event experience"
                                className="h-80 w-full object-cover sm:h-96"
                            />
                        </div>

                        <div className="absolute -bottom-5 left-5 rounded-xl border border-slate-100 bg-white p-5 shadow-lg sm:left-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-primary">
                                    <Users size={22} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-navy">
                                        One Platform
                                    </p>
                                    <p className="text-xs text-muted">
                                        Discover. Book. Experience.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Features */}
            <section className="bg-white px-5 py-20 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Why EventHub
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
                            Everything you need in one place
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                            A straightforward way to discover events and
                            manage your reservations.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={index}
                                    className="rounded-xl border border-border bg-background p-6 transition duration-300 hover:-translate-y-1 
                                    hover:border-primary/30 hover:shadow-md"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-5 text-lg font-semibold text-navy">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-muted">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="px-5 py-20 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Simple Process
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
                            How EventHub works
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                            Your next experience is just a few steps away.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        {steps.map((step) => (
                            <div
                                key={step.number}
                                className="border-t-2 border-primary/20 pt-6"
                            >
                                <span className="text-4xl font-bold text-blue-200">
                                    {step.number}
                                </span>

                                <h3 className="mt-5 text-xl font-semibold text-navy">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-muted">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="bg-white px-5 py-20 sm:px-8">
                <div className="mx-auto max-w-3xl">

                    <div className="text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Need Help?
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
                            Frequently Asked Questions
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-muted">
                            Find answers to common questions about EventHub.
                        </p>
                    </div>

                    <div className="mt-10 divide-y divide-border border-y border-border">
                        {faqs.map((faq, index) => {
                            const isOpen = activeFaq === index;

                            return (
                                <div key={index}>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveFaq(isOpen ? -1 : index)
                                        }
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-5 py-5 text-left"
                                    >
                                        <span className={`text-sm font-semibold sm:text-base ${
                                            isOpen ? "text-primary" : "text-navy"
                                        }`}>
                                            {faq.question}
                                        </span>

                                        <ChevronDown
                                            size={20}
                                            className={`shrink-0 text-muted transition-transform duration-300 ${
                                                isOpen ? "rotate-180 text-primary" : ""
                                            }`}
                                        />
                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ${
                                            isOpen
                                                ? "grid-rows-[1fr] opacity-100"
                                                : "grid-rows-[0fr] opacity-0"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="pb-5 pr-8 text-sm leading-7 text-muted">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* Bottom CTA */}
            <section className="px-5 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl rounded-2xl bg-navy px-6 py-12 text-center text-white sm:px-12">
                    <h2 className="text-2xl font-bold sm:text-3xl">
                        Ready to discover your next event?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">
                        Explore exciting experiences and reserve your seats
                        with EventHub.
                    </p>

                    <a
                        href="/"
                        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-navy 
                        transition hover:bg-blue-50"
                    >
                        Browse Events
                        <CalendarDays size={17} />
                    </a>
                </div>
            </section>

        </div>
    );
};

export default About;
