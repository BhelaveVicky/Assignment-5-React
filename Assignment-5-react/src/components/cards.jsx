import Data from "./data.jsx"
import './card.css'

function Cards(){
    return (
        <>
            <div id='outer'>
                {
                    Data
                    .filter(e => e.new==true)
                    .map(el => (
                        <div key={el.id} class='card'>
                            <h2>{el.company}</h2>
                            <br />
                            <h4>Position: {el.position}</h4>
                            <h4>Contract: {el.contract}</h4>
                            <h4>Loction: {el.location}</h4>
                            <h4>Skills: {el.languages}</h4>
                        </div>
                    ))
                }
            </div>
        </>
    )
}

export default Cards