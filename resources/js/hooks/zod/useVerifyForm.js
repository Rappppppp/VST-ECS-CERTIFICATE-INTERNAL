import { useState } from "react"

const useVerifyForm = () => {
    const [form, setForm] = useState({
        company: "",
        control_no: ""
    })

    const [errors, setErrors] = useState({})

    const handleField = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }))
        setErrors(prev => ({ ...prev, [field]: undefined }))
    }

    return { form, setForm, errors, setErrors, handleField }
}

export default useVerifyForm