const ApiErrorMessage = ({ message }) => {
    if (!message) return null
    return (
        <div className="mt-2 text-red-600 text-sm font-medium">
            {message}
        </div>
    )
}

export default ApiErrorMessage