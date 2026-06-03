import {useState} from 'react';

export default function Stateprops(){
    const[ageVisible , setAgeVisible] = useState(false);
    const[carVisible , setCarVisible] = useState(true);

    return(
        <div>
            <User name="John" course='Computer Science' age='20' isVisible={ageVisible} />
            <User name="Emilly" course='Mathematics' age='22' isVisible={ageVisible} />
            <button className='btn btn-primary' onClick={()=> setAgeVisible(!ageVisible)}>Age Toggle</button>
            <Cars brand="Toyota" model="Camry" year={2020} carVisible={carVisible} />
            <Cars brand="Honda" model="Civic" year={2021} carVisible={carVisible} />
            <Cars brand="Suzuki" model="Baleno" year={2019} carVisible={carVisible} />
            <button className='btn btn-success'  onClick={() => setCarVisible(!carVisible)}>Car Toggle</button>
        </div>
    );
}

function User(userData) {
    return (
        <div>
            <p><strong>Name:</strong> {userData.name}</p>
            <p><strong>Course:</strong> {userData.course}</p>
            {userData.isVisible && <p><strong>Age:</strong> {userData.age}</p>}
        </div>
    )
}

function Cars(props ){
    return(
        <div>
            <p><strong>Brand:</strong> {props.brand}</p>
            <p><strong>Model:</strong> {props.model}</p>
            {props.carVisible && <p><strong>Year:</strong> {props.year}</p>}
        </div>
    )
}