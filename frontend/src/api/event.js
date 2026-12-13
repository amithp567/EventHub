import axiosInstance from "./axiosInstance";

const buildEventFormData = (eventData) => {
    const formData = new FormData();

    Object.entries(eventData).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "") {
            return;
        }

        if (key === "poster") {
            if (value instanceof File) {
                formData.append("poster", value);
            }
            return;
        }

        formData.append(key, value);
    });

    return formData;
};

export const getEvents = async (params = {}) => {
    const response = await axiosInstance.get("/events/", {
        params
    });

    return response.data;
};


export const createEvent = async (eventData) => {
    const formData = buildEventFormData(eventData);

    const response = await axiosInstance.post("/events/", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });

    return response.data;
};

export const updateEvent = async (eventId, eventData) => {
    const formData = buildEventFormData(eventData);

    const response = await axiosInstance.patch(
        `/events/${eventId}/`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );

    return response.data;
};

export const deleteEvent = async (eventId) => {
    const response = await axiosInstance.delete(
        `/events/${eventId}/`
    );

    return response.data;
};

export const addEventSeats = async (eventId, seats) => {
    const response = await axiosInstance.post(
        `/events/${eventId}/add-seats/`,
        { seats }
    );

    return response.data;
};

