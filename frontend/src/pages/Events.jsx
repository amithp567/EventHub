import React, { useEffect, useState } from "react";
import {
    Search,
    Plus,
    MoreVertical,
    Pencil,
    Trash2,
    Armchair,
    X,
    CalendarDays,
    MapPin,
    Ticket,
    Loader2,
    Clock,
    IndianRupee
} from "lucide-react";
import { toast } from "react-toastify";

import {
    getEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    addEventSeats
} from "../api/event";

const CATEGORIES = [
    { value: "CONCERT", label: "Concert" },
    { value: "CONFERENCE", label: "Conference" },
    { value: "SPORTS", label: "Sports" },
    { value: "MOVIE", label: "Movie" },
    { value: "WORKSHOP", label: "Workshop" },
    { value: "SEMINAR", label: "Seminar" },
    { value: "EXHIBITION", label: "Exhibition" },
    { value: "COMEDY", label: "Comedy Show" },
    { value: "TECHNOLOGY", label: "Technology" },
    { value: "OTHER", label: "Other" }
];

const initialForm = {
    name: "",
    description: "",
    duration: "",
    poster: null,
    city: "",
    venue: "",
    category: "CONCERT",
    date: "",
    price: 1,
    total_seats: 1
};

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("ALL");
    const [totalCount, setTotalCount] = useState(0);

    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState("create");
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [form, setForm] = useState(initialForm);

    const [activeMenu, setActiveMenu] = useState(null);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showSeatModal, setShowSeatModal] = useState(false);
    const [seatCount, setSeatCount] = useState("");

    // Fetch Events With Backend Search and Category Filters
    const fetchEvents = async (params = {}) => {
        try {
            setLoading(true);

            const response = await getEvents(params);

            const result = response?.data ?? response;

            const eventList = Array.isArray(result)
                ? result
                : result?.results || [];

            setEvents(eventList);

            setTotalCount(
                result?.count ?? eventList.length
            );

        } catch (error) {
            toast.error("Failed to fetch events");
        } finally {
            setLoading(false);
        }
    };

        useEffect(() => {
        const params = {};

        if (search.trim()) {
            params.search = search.trim();
        }

        if (category !== "ALL") {
            params.category = category;
        }

        const timeout = setTimeout(() => {
            fetchEvents(params);
        }, 400);

        return () => clearTimeout(timeout);
    }, [search, category]);

    // Category Label
    const formatCategory = (value) => {
        return CATEGORIES.find(
            (item) => item.value === value
        )?.label || value;
    };

    // Open Create Modal
    const openCreateModal = () => {
        setModalType("create");
        setSelectedEvent(null);
        setForm({ ...initialForm });
        setShowModal(true);
    };

    // Open Edit Modal
    const openEditModal = (event) => {
        setModalType("edit");
        setSelectedEvent(event);

        setForm({
            name: event.name || "",
            description: event.description || "",
            duration: event.duration || "",
            poster: null,
            city: event.city || "",
            venue: event.venue || "",
            category: event.category || "CONCERT",
            date: event.date ? event.date.slice(0, 16) : "",
            price: event.price ?? 1
        });

        setShowModal(true);
        setActiveMenu(null);
    };

    // Form Change
    const handleFormChange = (e) => {
        const { name, value, files } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    // Create / Update Event
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            if (modalType === "create") {
                await createEvent(form);
                toast.success("Event created successfully");
            } else {
                const editData = {
                    name: form.name,
                    description: form.description,
                    duration: form.duration,
                    city: form.city,
                    venue: form.venue,
                    category: form.category,
                    date: form.date,
                    price: form.price
                };

                // Include poster only when a new file is selected
                if (form.poster instanceof File) {
                    editData.poster = form.poster;
                }

                await updateEvent(selectedEvent.id, editData);

                toast.success("Event updated successfully");
            }

            setShowModal(false);
            setForm({ ...initialForm });

            const params = {};

            if (search.trim()) params.search = search.trim();
            if (category !== "ALL") params.category = category;

            await fetchEvents(params);

        } catch (error) {
            const errors =
                error.response?.data?.data ||
                error.response?.data;

            toast.error(
                typeof errors === "object" && errors !== null
                    ? Object.values(errors).flat().join(", ")
                    : "Something went wrong"
            );
        } finally {
            setSaving(false);
        }
    };

    // Open Delete Modal
    const openDeleteModal = (event) => {
        setSelectedEvent(event);
        setShowDeleteModal(true);
        setActiveMenu(null);
    };

    // Delete Event
    const handleDelete = async () => {
        try {
            setSaving(true);

            await deleteEvent(selectedEvent.id);

            toast.success("Event deleted successfully");

            setShowDeleteModal(false);
            setSelectedEvent(null);

            const params = {};

            if (search.trim()) params.search = search.trim();
            if (category !== "ALL") params.category = category;

            await fetchEvents(params);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete event, This event might have bookings."
            );
        } finally {
            setSaving(false);
        }
    };

    // Open Add Seats Modal
    const openSeatModal = (event) => {
        setSelectedEvent(event);
        setSeatCount("");
        setShowSeatModal(true);
        setActiveMenu(null);
    };

    // Add Seats
    const handleAddSeats = async (e) => {
        e.preventDefault();

        if (!Number.isInteger(Number(seatCount)) || Number(seatCount) <= 0) {
            toast.error("Enter a valid number of seats");
            return;
        }

        try {
            setSaving(true);

            await addEventSeats(
                selectedEvent.id,
                Number(seatCount)
            );

            toast.success("Seats added successfully");

            setShowSeatModal(false);

            const params = {};

            if (search.trim()) params.search = search.trim();
            if (category !== "ALL") params.category = category;

            await fetchEvents(params);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to add seats"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div
            className="min-h-screen bg-gray-50 px-4 py-8 sm:px-8"
            onClick={() => activeMenu && setActiveMenu(null)}
        >
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">
                            Events
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage and organize all your events.
                        </p>
                    </div>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            openCreateModal();
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        Create Event
                    </button>
                </div>

                {/* Search and Category Filter */}
                <div className="mb-7 flex flex-col gap-3 sm:flex-row">

                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search events..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400"
                        />
                    </div>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 
                        outline-none focus:border-blue-400 sm:w-56"
                    >
                        <option value="ALL">All Categories</option>

                        {CATEGORIES.map((item) => (
                            <option key={item.value} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Event Count */}
                <div className="mb-5 flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">
                        All Events
                        <span className="ml-2 text-gray-400">
                            ({totalCount})
                        </span>
                    </p>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="flex min-h-64 items-center justify-center">
                        <Loader2
                            className="animate-spin text-blue-600"
                            size={30}
                        />
                    </div>
                ) : events.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-gray-300 bg-white py-20 text-center">
                        <CalendarDays
                            size={36}
                            className="mx-auto mb-3 text-gray-300"
                        />

                        <h3 className="font-medium text-gray-800">
                            No events found
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Try changing your search or create a new event.
                        </p>
                    </div>
                ) : (

                    /* Events Grid */
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {events.map((event) => (
                            <div
                                key={event.id}
                                className="overflow-visible rounded-xl border border-gray-200 bg-white transition 
                                duration-300 hover:-translate-y-1 hover:shadow-md"
                            >

                                {/* Event Image */}
                                <div className="group relative h-48 overflow-hidden rounded-t-xl bg-gray-100">

                                    <img
                                        src={event.poster || "/images/event.jpeg"}
                                        alt={event.name}
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = "/images/event.jpeg";
                                        }}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    {/* Three Dot Menu */}
                                    <div
                                        className="absolute right-3 top-3"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <button
                                            onClick={() =>
                                                setActiveMenu(
                                                    activeMenu === event.id
                                                        ? null
                                                        : event.id
                                                )
                                            }
                                            className="rounded-lg bg-white/95 px-1 py-2 text-gray-700 shadow-sm transition hover:bg-white"
                                        >
                                            <MoreVertical size={19} />
                                        </button>

                                        {activeMenu === event.id && (
                                            <div className="absolute right-0 top-11 z-20 w-44 overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg">

                                                <button
                                                    onClick={() => openEditModal(event)}
                                                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                                                >
                                                    <Pencil size={15} />
                                                    Edit Event
                                                </button>

                                                <button
                                                    onClick={() => openSeatModal(event)}
                                                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                                                >
                                                    <Armchair size={15} />
                                                    Add Seats
                                                </button>

                                                <button
                                                    onClick={() => openDeleteModal(event)}
                                                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                                                >
                                                    <Trash2 size={15} />
                                                    Delete Event
                                                </button>

                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Event Details */}
                                <div className="p-5">

                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="truncate text-lg font-semibold text-gray-900">
                                            {event.name}
                                        </h3>

                                        <span className="shrink-0 text-xs text-gray-400">
                                            {formatCategory(event.category)}
                                        </span>
                                    </div>

                                    <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
                                        {event.description || "No description available."}
                                    </p>

                                    <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">

                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <CalendarDays size={16} />
                                            <span>
                                                {event.date
                                                    ? new Date(event.date).toLocaleString()
                                                    : "Date not available"}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <MapPin size={16} />
                                            <span className="truncate">
                                                {event.venue}, {event.city}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <Clock size={16} />
                                            {event.duration || "Duration not available"}
                                        </div>

                                        <div className="flex items-center justify-between pt-1">
                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                <Ticket size={16} />
                                                Available Seats
                                            </div>

                                            <span className="text-sm font-semibold text-gray-900">
                                                {event.available_seats} / {event.total_seats}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                                            <span className="text-sm text-gray-500">
                                                Ticket Price
                                            </span>

                                            <span className="flex items-center text-base font-semibold text-gray-900">
                                                <IndianRupee size={15} />
                                                {event.price}
                                            </span>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                )}
            </div>

            {/* Create / Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    {modalType === "create"
                                        ? "Create Event"
                                        : "Edit Event"}
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    {modalType === "create"
                                        ? "Enter the event information below."
                                        : "Update the event information below."}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Event Name */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Event Name
                                </label>

                                <input
                                    name="name"
                                    required
                                    value={form.name}
                                    onChange={handleFormChange}
                                    placeholder="Enter event name"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    rows="3"
                                    value={form.description}
                                    onChange={handleFormChange}
                                    placeholder="Describe your event"
                                    className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm 
                                    outline-none focus:border-blue-400"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                {/* Category */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Category
                                    </label>

                                    <select
                                        name="category"
                                        value={form.category}
                                        onChange={handleFormChange}
                                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm 
                                        outline-none focus:border-blue-400"
                                    >
                                        {CATEGORIES.map((item) => (
                                            <option key={item.value} value={item.value}>
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Date */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Event Date
                                    </label>

                                    <input
                                        type="datetime-local"
                                        name="date"
                                        required
                                        value={form.date}
                                        onChange={handleFormChange}
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none 
                                        focus:border-blue-400"
                                    />
                                </div>

                                {/* City */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        City
                                    </label>

                                    <input
                                        name="city"
                                        required
                                        value={form.city}
                                        onChange={handleFormChange}
                                        placeholder="Enter city"
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none 
                                        focus:border-blue-400"
                                    />
                                </div>

                                {/* Venue */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Venue
                                    </label>

                                    <input
                                        name="venue"
                                        required
                                        value={form.venue}
                                        onChange={handleFormChange}
                                        placeholder="Enter venue"
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none 
                                        focus:border-blue-400"
                                    />
                                </div>

                                {/* Duration */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Duration
                                    </label>

                                    <input
                                        name="duration"
                                        value={form.duration}
                                        onChange={handleFormChange}
                                        placeholder="HH:MM:SS"
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none 
                                        focus:border-blue-400"
                                    />
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Ticket Price (₹)
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        min="0"
                                        step="0.01"
                                        required
                                        value={form.price}
                                        onChange={handleFormChange}
                                        placeholder="Enter ticket price"
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none 
                                        focus:border-blue-400"
                                    />
                                </div>

                                {/* Total Seats - Create Only */}
                                {modalType === "create" && (
                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                            Total Seats
                                        </label>

                                        <input
                                            type="number"
                                            name="total_seats"
                                            min="1"
                                            required
                                            value={form.total_seats}
                                            onChange={handleFormChange}
                                            placeholder="Enter total seats"
                                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none 
                                            focus:border-blue-400"
                                        />
                                    </div>
                                )}

                            </div>

                            {/* Poster */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Event Poster
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        setForm({
                                            ...form,
                                            poster: e.target.files[0] || null,
                                        });
                                    }}
                                />
                            </div>

                            {/* Form Actions */}
                            <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    disabled={saving}
                                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium 
                                    text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium 
                                    text-white hover:bg-blue-700 disabled:opacity-60"
                                >
                                    {saving && (
                                        <Loader2 size={16} className="animate-spin" />
                                    )}

                                    {modalType === "create"
                                        ? "Create Event"
                                        : "Save Changes"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">

                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <Trash2 size={20} />
                        </div>

                        <h2 className="text-lg font-semibold text-gray-900">
                            Delete Event?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Are you sure you want to delete
                            <span className="font-medium text-gray-800">
                                {" "}{selectedEvent?.name}
                            </span>
                            ? This action cannot be undone.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">

                            <button
                                onClick={() => setShowDeleteModal(false)}
                                disabled={saving}
                                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={saving}
                                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium 
                                text-white hover:bg-red-700 disabled:opacity-60"
                            >
                                {saving && (
                                    <Loader2 size={15} className="animate-spin" />
                                )}
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Seats Modal */}
            {showSeatModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">

                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Add Seats
                            </h2>

                            <button
                                onClick={() => setShowSeatModal(false)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <p className="mb-4 text-sm text-gray-500">
                            Add more seats to
                            <strong className="text-gray-800">
                                {" "}{selectedEvent?.name}
                            </strong>.
                        </p>

                        <div className="mb-4 rounded-lg bg-gray-50 p-3">
                            <p className="text-xs text-gray-500">
                                Current seat capacity
                            </p>

                            <p className="mt-1 text-lg font-semibold text-gray-900">
                                {selectedEvent?.total_seats}
                                <span className="ml-2 text-sm font-normal text-gray-500">
                                    Total seats
                                </span>
                            </p>
                        </div>

                        <form onSubmit={handleAddSeats}>

                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Number of seats
                            </label>

                            <input
                                type="number"
                                min="1"
                                required
                                value={seatCount}
                                onChange={(e) => setSeatCount(e.target.value)}
                                placeholder="Enter number of seats"
                                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none 
                                focus:border-blue-400"
                            />

                            <div className="mt-6 flex justify-end gap-3">

                                <button
                                    type="button"
                                    onClick={() => setShowSeatModal(false)}
                                    disabled={saving}
                                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium 
                                    text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm 
                                    font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                                >
                                    {saving && (
                                        <Loader2 size={15} className="animate-spin" />
                                    )}
                                    Add Seats
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Events;
