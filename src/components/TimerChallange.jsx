import { useState, useRef } from "react"
import ResultModal from "./ResultModal";

export default function TimerChallange({ title, targetTime }) {

    let timer = useRef();
    let dialog = useRef();

    const [timeExpired, setTimeExpired] = useState(false);
    const [timerStarted, setTimerStarted] = useState(false)

    function handleStart() {
        setTimerStarted(true);
        timer.current = setTimeout(() => {
            dialog.current.showModal();
            setTimeExpired(true)
        }, targetTime * 1000);
    }

    function handleStop() {
        clearTimeout(timer.current);
    }


    return (
        <>
            <ResultModal result={"Lost"} targetTime={targetTime} ref={dialog} />
            <section className="challenge">
                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? 's' : ''}
                </p>
                <p>
                    <button onClick={timerStarted ? handleStop : handleStart}>{timerStarted ? "Stop Challenge" : "Start Challenge"}</button>
                </p>
                <p className={timerStarted ? "active" : undefined}>
                    {timerStarted ? "Timer Active" : "Timer Inctive"}
                </p>
            </section>
        </>

    )

}