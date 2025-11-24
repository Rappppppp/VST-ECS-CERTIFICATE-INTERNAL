import { useState } from 'react'
import api from '../api'

export const useVerifyCertificate = () => {
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState(null)

    const verifyCertificate = async ({ control_no, company }) => {
        setLoading(true)
        setError(null)
        setResult(null)

        try {
            const response = await api.post('/verify', { control_no, company })

            // Optionally handle a "too many requests" message returned from the API
            if (response.status === 429 || response.data?.message?.includes('Too Many Requests')) {
                const tooManyRequestsError = {
                    message: 'You are sending requests too frequently. Please try again later.',
                }
                setError(tooManyRequestsError)
                return tooManyRequestsError
            }

            setResult(response.data)
            return response.data
        } catch (err) {
            // Check if Axios error is 429
            if (err?.response?.status === 429) {
                const tooManyRequestsError = {
                    status: 429,
                    message: 'You are sending requests too frequently. Please try again later.',
                }
                setError(tooManyRequestsError)
                return tooManyRequestsError
            }

            const apiErrors = err?.response?.data?.errors || err?.response?.data || err
            setError(apiErrors)
            return apiErrors
        } finally {
            setLoading(false)
        }
    }

    return { verifyCertificate, loading, result, error, setError }
}
