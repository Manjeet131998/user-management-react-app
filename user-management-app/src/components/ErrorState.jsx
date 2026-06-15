const ErrorState = ({message, onRetry}) =>{
    return(
        <div className="text-center mt-10">
            <p className="text-red-500 mb-4">{message}</p>

            <button onClick={onRetry}
            className="bg-red-500 text-white px-4 py-2 rounded">
                Retry
            </button>

        </div>
    )
}


export default ErrorState;