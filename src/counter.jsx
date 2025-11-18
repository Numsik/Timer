import { useState,useEffect,useRef } from "react";
import alertMp3 from "./music/alert.mp3";


function Timer (){

    const [time, setTime] = useState(0);
    const [repeat, setRepeat] = useState(1);


    const audioRef = useRef(new Audio(alertMp3))

    function startTimer(){

        let count = repeat;


        function run(){
            setTimeout(() =>{
                audioRef.current.play();
                count--;
                if(count > 0){
                    run();
                }

            },time)
        }
        run();


    }


    return(

        <>
        <input placeholder="how many seconds?" type="number" onChange={(e) => setTime(Number(e.target.value))}/>
        <input placeholder="how many times ?" type="number"/>
        <button onClick={startTimer}>Start timer</button>
        <p>Time: </p>
        </>
    )

}

export default Timer;