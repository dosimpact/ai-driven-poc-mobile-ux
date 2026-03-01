import axios, { AxiosError } from 'axios'

export const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10_000,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (error instanceof AxiosError) {
      console.error('[http] request failed', {
        status: error.response?.status,
        message: error.message,
        url: error.config?.url,
      })
    } else {
      console.error('[http] request failed', error)
    }

    return Promise.reject(error)
  },
)
