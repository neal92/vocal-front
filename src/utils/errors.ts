export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AppError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return 'An unexpected error occurred';
};

export const handleApiError = (error: unknown): { message: string; code: string } => {
  const message = getErrorMessage(error);

  if (error instanceof AppError) {
    return { message, code: error.code };
  }

  // Check for network errors
  if (message.includes('Network')) {
    return { message: 'Network error. Please check your connection.', code: 'NETWORK_ERROR' };
  }

  // Check for timeout
  if (message.includes('timeout')) {
    return { message: 'Request timeout. Please try again.', code: 'TIMEOUT' };
  }

  return { message, code: 'UNKNOWN_ERROR' };
};
