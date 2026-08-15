export default function ResultModal({ result, targetTime, ref }) {

    return (
        <dialog ref={ref} className="result-modal">
            <h2>You{result}</h2>
            <p>YYour target time was <strong>{targetTime} seconds</strong></p>
            <form method="dialog">
                <button>Close</button>
            </form>

        </dialog>
    )
}