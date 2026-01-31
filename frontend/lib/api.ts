const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface RequestOptions extends RequestInit {
    token?: string;
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { token, headers, ...rest } = options;

    const defaultHeaders: HeadersInit = {
        'Content-Type': 'application/json',
    };

    if (token) {
        defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
        ...rest,
        headers: {
            ...defaultHeaders,
            ...headers,
        },
    };

    const response = await fetch(`${API_URL}${endpoint}`, config);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
}

export const api = {
    get: <T>(endpoint: string, token?: string) => request<T>(endpoint, { method: 'GET', token }),
    post: <T>(endpoint: string, body: any, token?: string) => request<T>(endpoint, { method: 'POST', body: JSON.stringify(body), token }),
    put: <T>(endpoint: string, body: any, token?: string) => request<T>(endpoint, { method: 'PUT', body: JSON.stringify(body), token }),
    delete: <T>(endpoint: string, token?: string) => request<T>(endpoint, { method: 'DELETE', token }),
};
