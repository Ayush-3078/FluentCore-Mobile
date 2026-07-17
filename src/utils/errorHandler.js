export const formatError = (error) => {
  if (!error) return { message: "An unexpected error occurred", type: "UNKNOWN" };

  // If it's not an axios error, handle standard JS errors
  if (!error.isAxiosError) {
    return {
      message: error.message || "An unexpected error occurred",
      type: "UNKNOWN",
      originalError: error,
    };
  }

  // Network errors (no internet, DNS lookup failed, etc.)
  if (error.message === "Network Error") {
    return {
      message: "Network error. Please check your internet connection and try again.",
      type: "NETWORK",
      originalError: error,
    };
  }

  // Timeout errors
  if (error.code === "ECONNABORTED") {
    return {
      message: "Request timed out. The server is taking too long to respond.",
      type: "TIMEOUT",
      originalError: error,
    };
  }

  // Server errors (Response received but status is not 2xx)
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data;

    // Validation errors (400)
    if (status === 400) {
      const errorMessage = data?.message || data?.error || "Invalid request. Please check your input.";
      return {
        message: errorMessage,
        type: "VALIDATION",
        status,
        originalError: error,
      };
    }

    // Unauthorized / Forbidden
    if (status === 401 || status === 403) {
      return {
        message: data?.message || "You don't have permission to perform this action.",
        type: "AUTH",
        status,
        originalError: error,
      };
    }

    // Not Found
    if (status === 404) {
      return {
        message: "The requested resource could not be found.",
        type: "NOT_FOUND",
        status,
        originalError: error,
      };
    }

    // Internal Server Errors (500+)
    if (status >= 500) {
      return {
        message: "Server error. Our team has been notified. Please try again later.",
        type: "SERVER",
        status,
        originalError: error,
      };
    }

    // Other API errors
    return {
      message: data?.message || `An error occurred (Status: ${status})`,
      type: "API_ERROR",
      status,
      originalError: error,
    };
  }

  // Fallback
  return {
    message: error.message || "An unexpected error occurred",
    type: "UNKNOWN",
    originalError: error,
  };
};
