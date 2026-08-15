export default function ResultModal({ timeRemaining, targetTime, ref, handleReset }) {

    const formattedResult = (timeRemaining / 1000).toFixed(2);
    const hasLost = timeRemaining <= 0;
    const score = Math.round((1 - timeRemaining / (targetTime * 1000)) * 100);

    return (
        <dialog ref={ref} className="result-modal" onClose={handleReset}>
            {hasLost ? <h2>You Lost</h2> : <h2>Your score is <strong>{score}</strong></h2>}
            <p>Your target time was <strong>{targetTime} seconds</strong></p>
            <p>You stopped the timer with <strong>{formattedResult} second left </strong></p>
            <form method="dialog" onSubmit={handleReset}>
                <button>Close</button>
            </form>

        </dialog>
    )
}