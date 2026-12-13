import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    SlidersHorizontal,
    ChevronLeft,
    ChevronRight,
    CalendarDays,
    MapPin,
    Clock,
    X,
    IndianRupee,
    Users
} from "lucide-react";
import { getEvents } from "../api/event";
import { toast } from "react-toastify";
import { createBooking } from "../api/booking";
import { ErrorCatcher } from "../components/ErrorCatcher";

const DEFAULT_EVENT_IMAGE = "/images/event.jpeg";

const Home = () => {
    const [bookingLoading, setBookingLoading] = useState(false);
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [selectedSeats, setSelectedSeats] = useState(1);
    const navigate = useNavigate();
    const searchTimeout = useRef(null);

    const [events, setEvents] = useState([]);
    const [featuredEvents, setFeaturedEvents] = useState([]);

    const [loading, setLoading] = useState(true);
    const [featuredLoading, setFeaturedLoading] = useState(true);

    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedEvent, setSelectedEvent] = useState(null);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [ordering, setOrdering] = useState("");

    const [showFilters, setShowFilters] = useState(false);

    const getEventList = (response) => {
        if (Array.isArray(response)) {
            return response;
        }

        return (
            response?.data?.results ??
            response?.data ??
            response?.results ??
            []
        );
    };


    const handleBookClick = () => {
        if (!localStorage.getItem("access")) {
            navigate("/login");
            return;
        }

        setSelectedSeats(1);
        setShowBookingModal(true);
    };
    const handleBooking = async () => {
        try {
            setBookingLoading(true);

            const response = await createBooking(
                selectedEvent.id,
                selectedSeats
            );

            toast.success(response.message || "Booking successful!");

            setShowBookingModal(false);
            setSelectedEvent(null);
            navigate('/book/me')

        } catch (error) {
            toast.error(ErrorCatcher(error));
        } finally {
            setBookingLoading(false);
        }
    };
    const fetchEvents = async (params = {}) => {
        try {
            setLoading(true);

            const response = await getEvents(params);

            setEvents(getEventList(response));
        } catch (error) {
            console.error("Unable to fetch events:", error);
            setEvents([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchFeaturedEvents = async () => {
        try {
            setFeaturedLoading(true);

            const response = await getEvents({ limit: 5 });

            setFeaturedEvents(getEventList(response).slice(0, 5));
        } catch (error) {
            console.error("Unable to fetch featured events:", error);
            setFeaturedEvents([]);
        } finally {
            setFeaturedLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
        fetchFeaturedEvents();

        return () => {
            clearTimeout(searchTimeout.current);
        };
    }, []);

    useEffect(() => {
        if (featuredEvents.length <= 1) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % featuredEvents.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [featuredEvents.length]);

    useEffect(() => {
        clearTimeout(searchTimeout.current);

        searchTimeout.current = setTimeout(() => {
            fetchEvents({
                search: search || undefined,
                category: category || undefined,
                start_date: startDate || undefined,
                end_date: endDate || undefined,
                ordering: ordering || undefined
            });
        }, 500);

        return () => clearTimeout(searchTimeout.current);
    }, [search]);

    const applyFilters = (updated = {}) => {
        const params = {
            search: search || undefined,
            category: updated.category ?? category,
            start_date: updated.startDate ?? startDate,
            end_date: updated.endDate ?? endDate,
            ordering: updated.ordering ?? ordering
        };

        Object.keys(params).forEach((key) => {
            if (!params[key]) {
                delete params[key];
            }
        });

        fetchEvents(params);
    };

    const clearFilters = () => {
        clearTimeout(searchTimeout.current);

        setSearch("");
        setCategory("");
        setStartDate("");
        setEndDate("");
        setOrdering("");

        fetchEvents();
    };

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % featuredEvents.length);
    };

    const prevSlide = () => {
        setActiveIndex(
            (prev) =>
                (prev - 1 + featuredEvents.length) % featuredEvents.length
        );
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

    const formatDuration = (duration) => {
        if (!duration) return "Not specified";

        const [hours, minutes, seconds] = duration.split(":").map(Number);

        if (hours && minutes) return `${hours} hr ${minutes} min`;
        if (hours) return `${hours} hr`;
        if (minutes) return `${minutes} min`;
        if (seconds) return `${seconds} sec`;

        return "Not specified";
    };

    const activeEvent = featuredEvents[activeIndex];

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-10">

            {!featuredLoading && activeEvent && (
                <section
                    onClick={() => setSelectedEvent(activeEvent)}
                    className="group relative h-[420px] cursor-pointer overflow-hidden rounded-2xl 
                    bg-slate-900 sm:h-[500px] lg:h-[560px]"
                >
                    <img
                        key={activeEvent.id}
                        src={activeEvent.poster || DEFAULT_EVENT_IMAGE}
                        alt={activeEvent.name}
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />

                    <div className="absolute bottom-0 left-0 z-10 max-w-3xl p-6 text-white sm:p-10 lg:p-14">
                        <h1 className="mt-5 text-3xl font-bold sm:text-5xl lg:text-6xl">
                            {activeEvent.name}
                        </h1>

                        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/90">
                            
                            <span className="flex items-center gap-2">
                                <MapPin size={17} />
                                {activeEvent.city}
                            </span>

                            <span className="flex items-center gap-2">
                                <CalendarDays size={17} />
                                {formatDate(activeEvent.date)}
                            </span>

                            <span className="flex items-center gap-2">
                                <Clock size={17} />
                                {formatDuration(activeEvent.duration)}
                            </span>

                            <span className="flex items-center gap-1">
                                <IndianRupee size={17} />
                                {activeEvent.price}
                            </span>
                        </div>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedEvent(activeEvent);
                            }}
                            className="mt-7 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-900 
                            transition hover:bg-blue-50"
                        >
                            Explore
                        </button>
                    </div>

                    {featuredEvents.length > 1 && (
                        <>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    prevSlide();
                                }}
                                className="absolute left-4 top-1/3 sm:top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 
                                items-center justify-center 
                                rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/60"
                            >
                                <ChevronLeft size={24} />
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    nextSlide();
                                }}
                                className="absolute right-4 top-1/3 sm:top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 
                                items-center justify-center 
                                rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/60"
                            >
                                <ChevronRight size={24} />
                            </button>

                            <div className="absolute bottom-5 right-6 z-20 flex gap-2 sm:right-10">
                                {featuredEvents.map((event, index) => (
                                    <button
                                        key={event.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveIndex(index);
                                        }}
                                        className={`h-2 rounded-full transition-all ${
                                            activeIndex === index
                                                ? "w-8 bg-white"
                                                : "w-2 bg-white/50"
                                        }`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </section>
            )}

            {featuredLoading && (
                <div className="flex h-[420px] items-center justify-center rounded-2xl bg-slate-200 sm:h-[500px]">
                    <p className="text-sm text-slate-500">
                        Loading featured events...
                    </p>
                </div>
            )}

            {/* Search and Filters */}
            <section className="mt-10">
                <form
                    onSubmit={(e) => e.preventDefault()}
                    className="flex flex-col gap-3 sm:flex-row"
                >
                    <div className="relative flex-1">
                        <Search
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search events, venues, cities..."
                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 
                            text-sm outline-none 
                            transition focus:border-blue-500"
                        />
                    </div>

                    <select
                        value={ordering}
                        onChange={(e) => {
                            setOrdering(e.target.value);
                            applyFilters({ ordering: e.target.value });
                        }}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 
                        outline-none focus:border-blue-500"
                    >
                        <option value="">Sort by</option>
                        <option value="date">Oldest date</option>
                        <option value="-date">Newest date</option>
                        <option value="price">Price: Low to High</option>
                        <option value="-price">Price: High to Low</option>
                    </select>

                    <button
                        type="button"
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 
                        text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                        <SlidersHorizontal size={18} />
                        Filters
                    </button>
                </form>

                {showFilters && (
                    <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Category
                            </label>

                            <select
                                value={category}
                                onChange={(e) => {
                                    setCategory(e.target.value);
                                    applyFilters({ category: e.target.value });
                                }}
                                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                            >
                                <option value="">All categories</option>
                                <option value="CONCERT">Concert</option>
                                <option value="CONFERENCE">Conference</option>
                                <option value="SPORTS">Sports</option>
                                <option value="MOVIE">Movie</option>
                                <option value="WORKSHOP">Workshop</option>
                                <option value="SEMINAR">Seminar</option>
                                <option value="EXHIBITION">Exhibition</option>
                                <option value="COMEDY">Comedy</option>
                                <option value="TECHNOLOGY">Technology</option>
                                <option value="OTHER">Other</option>
                
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Start Date
                            </label>

                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => {
                                    setStartDate(e.target.value);
                                    applyFilters({ startDate: e.target.value });
                                }}
                                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                End Date
                            </label>

                            <input
                                type="date"
                                value={endDate}
                                min={startDate || undefined}
                                onChange={(e) => {
                                    setEndDate(e.target.value);
                                    applyFilters({ endDate: e.target.value });
                                }}
                                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="flex gap-3 sm:col-span-3">
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 
                                transition hover:bg-slate-50"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>
                )}
            </section>

            {/* Event Cards */}
            <section className="mt-7">
                {loading ? (
                    <div className="py-16 text-center text-slate-500">
                        Loading events...
                    </div>
                ) : events.length === 0 ? (
                    <div className="rounded-xl bg-white py-16 text-center text-slate-500">
                        No events found.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {events.map((event, index) => (
                            <div
                                key={event.id}
                                onClick={() => setSelectedEvent(event)}
                                style={{ animationDelay: `${index * 120}ms` }}
                                className="event-card cursor-pointer overflow-hidden rounded-xl border border-slate-200 
                                bg-white transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="relative h-48 bg-slate-200">
                                    <img
                                        src={event.poster || DEFAULT_EVENT_IMAGE}
                                        alt={event.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <div className="p-5 ">
                                    <div className="flex justify-between">
                                    <h3 className="truncate text-lg font-bold text-slate-900">
                                        {event.name}
                                    </h3>
                                    <span className="capitalize text-xs font-bold text-gray-400">{event.category}</span>
                                    </div>


                                    <div className="mt-3 space-y-2 text-sm text-slate-500">
                                        <p className="flex items-center gap-2">
                                            <CalendarDays size={16} />
                                            {formatDate(event.date)}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <MapPin size={16} />
                                            {event.city}, {event.venue}
                                        </p>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                        <div>
                                            <p className="text-xs text-slate-400">
                                                Ticket Price
                                            </p>
                                            <p className="font-bold text-slate-900">
                                                ₹{event.price}
                                            </p>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-xs text-slate-400">
                                                Available Seats
                                            </p>
                                            <p className="font-semibold text-slate-700">
                                                {event.available_seats}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Event Details Modal */}
            {selectedEvent && (
                <div
                    onClick={() => setSelectedEvent(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                    >
                        <button
                            onClick={() => setSelectedEvent(null)}
                            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 
                            text-white transition hover:bg-black/70"
                        >
                            <X size={21} />
                        </button>

                        <div className="relative h-64 bg-slate-200 sm:h-96">
                            <img
                                src={selectedEvent.poster || DEFAULT_EVENT_IMAGE}
                                alt={selectedEvent.name}
                                className="h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                            <div className="absolute bottom-6 left-6 text-white sm:left-9">
                                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                                    {selectedEvent.category}
                                </span>

                                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                                    {selectedEvent.name}
                                </h2>

                                <p className="mt-2 flex items-center gap-2 text-sm text-white/90">
                                    <MapPin size={16} />
                                    {selectedEvent.venue}, {selectedEvent.city}
                                </p>
                            </div>
                        </div>

                        <div className="p-6 sm:p-9">
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div className="flex items-center gap-3">
                                    <CalendarDays className="text-blue-600" />
                                    <div>
                                        <p className="text-xs text-slate-400">
                                            Event Date
                                        </p>
                                        <p className="font-medium text-slate-800">
                                            {formatDate(selectedEvent.date)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Clock className="text-blue-600" />
                                    <div>
                                        <p className="text-xs text-slate-400">
                                            Duration
                                        </p>
                                        <p className="font-medium text-slate-800">
                                            {formatDuration(selectedEvent.duration)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <IndianRupee className="text-blue-600" />
                                    <div>
                                        <p className="text-xs text-slate-400">
                                            Ticket Price
                                        </p>
                                        <p className="font-medium text-slate-800">
                                            ₹{selectedEvent.price}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Users className="text-blue-600" />
                                    <div>
                                        <p className="text-xs text-slate-400">
                                            Available Seats
                                        </p>
                                        <p className="font-medium text-slate-800">
                                            {selectedEvent.available_seats}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-7 border-t border-slate-100 pt-6">
                                <h3 className="text-lg font-bold text-slate-900">
                                    About this event
                                </h3>

                                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                                    {selectedEvent.description || "No description available."}
                                </p>
                                <h3 className="text-lg font-bold text-slate-900 mt-5">
                                    Venue
                                </h3>

                                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                                    {selectedEvent.venue || ""}
                                </p>
                            </div>

                            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                                <div>
                                    <p className="text-xs text-slate-400">
                                        Event Code
                                    </p>
                                    <p className="font-semibold text-slate-800">
                                        {selectedEvent.code}
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setSelectedEvent(null)}
                                        className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition
                                         hover:bg-slate-50"
                                    >
                                        Close
                                    </button>

                                    <button
                                        disabled={selectedEvent.available_seats <= 0}
                                        onClick={handleBookClick}
                                        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 
                                        disabled:cursor-not-allowed disabled:bg-slate-300"
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* booking */}
            {showBookingModal && selectedEvent && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onClick={() => setShowBookingModal(false)}
                >
                    <div
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="text-xl font-semibold text-slate-900">
                            Book Tickets
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {selectedEvent.name}
                        </p>

                        <div className="mt-6 rounded-xl border border-slate-200 p-5">
                            <p className="text-sm font-medium text-slate-600">
                                Select number of seats
                            </p>

                            <div className="mt-5 flex items-center justify-center gap-8">
                                <button
                                    disabled={selectedSeats <= 1}
                                    onClick={() =>
                                        setSelectedSeats((prev) => Math.max(1, prev - 1))
                                    }
                                    className="flex h-10 w-10 items-center justify-center rounded-full border 
                                    border-slate-300 text-xl text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                                >
                                    −
                                </button>

                                <span className="min-w-10 text-center text-3xl font-semibold text-slate-900">
                                    {selectedSeats}
                                </span>

                                <button
                                    disabled={selectedSeats >= selectedEvent.available_seats}
                                    onClick={() =>
                                        setSelectedSeats((prev) =>
                                            Math.min(selectedEvent.available_seats, prev + 1)
                                        )
                                    }
                                    className="flex h-10 w-10 items-center justify-center rounded-full border 
                                    border-slate-300 text-xl text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                                >
                                    +
                                </button>
                            </div>

                            <div className="mt-5 flex flex-wrap justify-center gap-2">
                                {[10, 50, 100].map((count) => (
                                    <button
                                        key={count}
                                        disabled={selectedSeats + count > selectedEvent.available_seats}
                                        onClick={() =>
                                            setSelectedSeats((prev) => prev + count)
                                        }
                                        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium 
                                        text-slate-600 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 
                                        disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        +{count}
                                    </button>
                                ))}
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                <span className="text-sm text-slate-500">
                                    Available seats
                                </span>
                                <span className="text-sm font-semibold text-slate-800">
                                    {selectedEvent.available_seats}
                                </span>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                                <span className="text-sm text-slate-500">
                                    Total amount
                                </span>
                                <span className="text-lg font-semibold text-slate-900">
                                    ₹{Number(selectedEvent.price) * selectedSeats}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => setShowBookingModal(false)}
                                className="flex-1 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold 
                                text-slate-700 transition hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                disabled={bookingLoading || selectedSeats < 1}
                                onClick={handleBooking}
                                className="flex-1 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white 
                                transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                            >
                                {bookingLoading ? "Booking..." : "Book"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Home;
