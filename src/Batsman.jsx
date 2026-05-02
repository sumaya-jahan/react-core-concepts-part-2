import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0);
    const [sixes , setSixes]=useState(0)

    const handleSingles=()=>{
        const updatedRuns=runs+1;
        setRuns(updatedRuns)
    }
    const handleSix=()=>{
        const updatedRuns=runs+6;
        const updatedSix=sixes+1;
        setRuns(updatedRuns)
        setSixes(updatedSix)
    }
    const handleFour=()=>{
        const updatedRuns=runs+4;
        setRuns(updatedRuns)
    }

    return (
        <div>
            <h3>Player: BD Batsman</h3>
            {
                runs > 50 && <p>you score :50</p>
            }
            <h1 >Score: {runs} </h1>
            <h1 >Six: {sixes} </h1>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleSix}>Six</button>
            <button onClick={handleFour}>Four</button>
        </div>
    )
}