export type ApiMeta = {
  page?: number;
  limit?: number;
  total?: number;
};

export type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: ApiMeta;
};

export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export function ok<T>(data: T, meta?: ApiMeta): ApiSuccess<T> {
  return meta ? { success: true, data, meta } : { success: true, data };
}

export function fail(code: string, message: string, details?: unknown): ApiError {
  return {
    success: false,
    error: details === undefined ? { code, message } : { code, message, details },
  };
}
