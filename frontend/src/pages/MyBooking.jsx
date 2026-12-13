import { useEffect, useState } from "react";
import {
    CalendarDays,
    MapPin,
    Ticket,
    Clock,
} from "lucide-react";
import { toast } from "react-toastify";
import { getMyBookings, cancelBooking } from "../api/booking";
import { ErrorCatcher } from "../components/ErrorCatcher";

const DEFAULT_EVENT_IMAGE = "/images/event.jpeg";

const MyBooking = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("");
    const [ordering, setOrdering] = useState("-created_at");

    const [showCancelModal, setShowCancelModal] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState(null);
    const [cancelLoading, setCancelLoading] = useState(false);

    useEffect(() => {
        fetchBookings();
    }, [status, ordering]);

    const fetchBookings = async () => {
        try {
            setLoading(true);

            const response = await getMyBookings({
                status,
                ordering
            });

            const data = response?.data;

            setBookings(
                Array.isArray(data)
                    ? data
                    : data?.results || []
            );
        } catch (error) {
            toast.error(ErrorCatcher(error));
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    const formatTime = (date) => {
        if (!date) return "";

        return new Date(date).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const formatDuration = (duration) => {
        if (!duration) return "Duration unavailable";

        const [hours, minutes] = duration.split(":");

        return `${Number(hours)}h ${Number(minutes)}m`;
    };


    const handleCancelBooking = async () => {
        try {
            setCancelLoading(true);

            const response = await cancelBooking(selectedBookingId);

            toast.success(
                response?.message || "Booking cancelled successfully!"
            );

            setShowCancelModal(false);
            setSelectedBookingId(null);

            await fetchBookings();
        } catch (error) {
            toast.error(ErrorCatcher(error));
        } finally {
            setCancelLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            My Bookings
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            View and manage your event bookings.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">

                        {/* Status Filter */}
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 
                            outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                            <option value="">All Bookings</option>
                            <option value="CONFIRMED">Confirmed</option>
                            <option value="CANCELLED">Cancelled</option>
                            <option value="COMPLETED">Completed</option>
                        </select>

                        {/* Sorting */}
                        <select
                            value={ordering}
                            onChange={(e) => setOrdering(e.target.value)}
                            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none 
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                            <option value="-created_at">
                                Newest First
                            </option>

                            <option value="created_at">
                                Oldest First
                            </option>
                        </select>

                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                            >
                                <div className="h-48 animate-pulse bg-slate-200" />

                                <div className="space-y-4 p-5">
                                    <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200" />
                                    <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                                    <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                                    <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : bookings.length === 0 ? (

                    /* Empty State */
                    <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
                        <Ticket className="mx-auto h-12 w-12 text-slate-300" />

                        <h2 className="mt-4 text-lg font-semibold text-slate-800">
                            No bookings found
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Your event bookings will appear here.
                        </p>
                    </div>

                ) : (

                    /* Booking Cards */
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {bookings.map((booking) => {
                            const event = booking.event;

                            return (
                                <div
                                    key={booking.id}
                                    className="overflow-hidden rounded-xl border border-slate-200 bg-white transition 
                                    hover:border-slate-300 
                                    hover:shadow-md"
                                >

                                    {/* Event Image */}
                                    <div className="relative h-48 bg-slate-200">
                                        <img
                                            src={event?.poster || DEFAULT_EVENT_IMAGE}
                                            alt={event?.name || "Event"}
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = DEFAULT_EVENT_IMAGE;
                                            }}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    {/* Card Body */}
                                    <div className="p-5">

                                        <div>
                                            <div className="flex justify-between">
                                                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                                                    {event?.category}
                                                </p>

                                                <p className={`text-sm capitalize ${
                                                    booking?.status === "CONFIRMED"
                                                        ? "text-emerald-600"
                                                        : booking?.status === "CANCELLED"
                                                        ? "text-red-600"
                                                        : booking?.status === "COMPLETED"
                                                        ? "text-blue-600"
                                                        : "text-slate-500"
                                                }`}>
                                                    {booking?.status?.toLowerCase()}
                                                </p>
                                            </div>

                                            <h2 className="mt-1 text-lg font-bold text-slate-900">
                                                {event?.name}
                                            </h2>

                                            <p className="mt-1 text-xs text-slate-400">
                                                Booking ID: {booking.code}
                                            </p>
                                        </div>

                                        <div className="my-4 border-t border-slate-100" />

                                        {/* Event Details */}
                                        <div className="space-y-3">

                                            <div className="flex items-start gap-3 text-sm text-slate-600">
                                                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />

                                                <div>
                                                    <p>{formatDate(event?.date)}</p>
                                                    <p className="text-xs text-slate-400">
                                                        {formatTime(event?.date)}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-3 text-sm text-slate-600">
                                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />

                                                <div>
                                                    <p>{event?.city}</p>
                                                    <p className="text-xs text-slate-400">
                                                        {event?.venue}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3 text-sm text-slate-600">
                                                <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                                                <span>
                                                    {formatDuration(event?.duration)}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-3 text-sm text-slate-600">
                                                <Ticket className="h-4 w-4 shrink-0 text-slate-400" />
                                                <span>
                                                    {booking.seats ?? "—"} Seats
                                                </span>
                                            </div>

                                        </div>

                                        {/* Amount */}
                                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                            <span className="text-sm text-slate-500">
                                                Total Amount
                                            </span>

                                            <span className="text-lg font-bold text-slate-900">
                                                ₹{Number(booking.total_amount).toLocaleString("en-IN")}
                                            </span>
                                        </div>

                                        {/* Cancel Button */}
                                        {booking.status === "CONFIRMED" && (
                                            <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
                                                <button
                                                    onClick={() => {
                                                        setSelectedBookingId(booking.id);
                                                        setShowCancelModal(true);
                                                    }}
                                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2 
                                                    text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-100 active:scale-[0.98]"
                                                >
                                                    Cancel Booking
                                                </button>
                                            </div>
                                        )}

                                    </div>
                                </div>
                            );
                        })}

                    </div>
                )}

            </div>

            {/* Cancellation Confirmation Modal */}
            {showCancelModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onClick={() => {
                        if (!cancelLoading) {
                            setShowCancelModal(false);
                            setSelectedBookingId(null);
                        }
                    }}
                >
                    <div
                        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <span className="text-xl font-bold">!</span>
                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-slate-900">
                            Cancel Booking?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Are you sure you want to cancel this booking?
                            This action may not be reversible.
                        </p>

                        <div className="mt-6 flex gap-3">

                            <button
                                disabled={cancelLoading}
                                onClick={() => {
                                    setShowCancelModal(false);
                                    setSelectedBookingId(null);
                                }}
                                className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold 
                                text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                            >
                                No, Keep Booking
                            </button>

                            <button
                                disabled={cancelLoading}
                                onClick={handleCancelBooking}
                                className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white 
                                transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {cancelLoading ? "Cancelling..." : "Yes, Cancel"}
                            </button>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default MyBooking;
