
export const ErrorCatcher = (error) => {
  const data = error.response?.data;

  if (data?.message) {
    return data.message;
  }

  if (data?.detail) {
    return data.detail;
  }

  if (data && typeof data === "object") {
    const messages = Object.values(data).flat(Infinity);

    if (messages.length > 0) {
      return messages.join(" ");
    }
  }

  if (error.code === "ECONNABORTED") {
    return "Request timeout. Please try again.";
  }

  if (!error.response) {
    return "Unable to connect to server. Please try again.";
  }

  return "Something went wrong. Please try again.";
};
