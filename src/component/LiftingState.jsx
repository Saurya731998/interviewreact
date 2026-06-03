import{useState} from 'react';
export default function LiftingState(){
     const[text , setText] = useState('');
     const[square , setSquare] = useState(0);

        return(
            <div>
                <h2>Parent component:{text}</h2>
                <Child text={text} setText={setText}/>

                 <h2>Square of the number : {square}</h2> 
                 <Child1 setSquare={setSquare} /> 

            </div>

            
        )
}

function Child({text , setText}){
    return(
        <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder='Enter text'
        />
    );
}

function Child1({setSquare}){
    const getSquare = (num) => {
        if(!num) return;
        setSquare(num * num); 
    }
    getSquare(5);
}