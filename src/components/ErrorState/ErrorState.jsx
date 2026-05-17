import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";



export default function ErrorState({message}) {
    return <>
        <div className="text-center py-16">
            <div className="text-4xl mb-3"><FontAwesomeIcon icon={faTriangleExclamation} /></div>
            <h3 className="text-sm font-medium text-gray-700 mb-1">Something Went Wrong</h3>
            <p className="text-xs text-gray-400">{message || 'Failed To Looad Jobs. Please Try Again.'}</p>
            <button onClick={()=> window.location.reload()} className="mt-4 text-xs text-blue-500 hover:underline">Try again</button>
        </div>
    </>
}