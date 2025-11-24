import { useState, useEffect } from "react";
import { verifySchema } from "./zod/schemas";

export const useSubmissionGuard = (verifyCertificate, setModalOpen) => {
    const [errors, setErrors] = useState({});
    const [tooManyRequests, setTooManyRequests] = useState(0);

    // --- Countdown Timer ---
    useEffect(() => {
        let timer;
        if (tooManyRequests > 0) {
            timer = setInterval(() => {
                setTooManyRequests(prev => prev - 1);
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [tooManyRequests]);

    // --- Submit Handler ---
    const handleSubmit = async (form) => {
        const parsed = verifySchema.safeParse({
            company: form.company,
            control_no: form.control_no
        });

        if (!parsed.success) {
            const fieldErrors = parsed.error.flatten().fieldErrors;
            setErrors(fieldErrors);

            localStorage.setItem(
                "last_submission",
                JSON.stringify({
                    ...parsed.data,
                    error: fieldErrors,
                    timestamp: Date.now(),
                })
            );

            return { success: false };
        }

        setErrors({});

        // --- Cache Check ---
        const cached = JSON.parse(localStorage.getItem("last_submission") || "{}");
        const now = Date.now();

        const samePayload =
            cached.company === parsed.data.company &&
            cached.control_no === parsed.data.control_no;

        if (samePayload && cached.timestamp && now - cached.timestamp < 60000) {
            if (cached.error) {
                setErrors(cached.error);
                return { success: false, cached: true };
            }

            setModalOpen(true);
            return { success: true, cached: true };
        }

        // --- API Call ---
        try {
            const data = await verifyCertificate(parsed.data);

            if (data?.status === 429) {
                setTooManyRequests(60); // 1 minute
                return { success: false, rateLimited: true };
            }

            if (data?.success === true) {
                setModalOpen(true);
                return { success: true };
            }

            setErrors(data?.errors || {});
            localStorage.setItem(
                "last_submission",
                JSON.stringify({
                    ...parsed.data,
                    error: data?.errors || {},
                    timestamp: Date.now(),
                })
            );

            return { success: false };

        } catch (error) {
            setErrors({ form: { general: "An unexpected error occurred" } });
            return { success: false };
        }
    };

    return {
        errors,
        setErrors,
        tooManyRequests,
        handleSubmit,
    };
};
