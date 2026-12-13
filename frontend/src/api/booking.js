import axiosInstance from "./axiosInstance";

export const createBooking = async (eventId, seats) => {
    const response = await axiosInstance.post(
        `/events/${eventId}/book/`,
        {
            seats: seats
        }
    );

    return response.data;
};

export const getMyBookings = async (params = {}) => {
    const response = await axiosInstance.get("/book/me/", {
        params: {
            status: params.status || undefined,
            ordering: params.ordering || undefined
        }
    });

    return response.data;
};


export const cancelBooking = async (bookingId) => {
    const response = await axiosInstance.post(
        `/book/${bookingId}/cancel/`
    );

    return response.data;
};