import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import contact from "./contact";

import Stateprops from "./component/Stateprops";
import LiftingState from "./component/LiftingState";

function App() {
  const [show, setShow] = useState(true);
  return (
    <BrowserRouter>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/home">Home</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/count">Count</Link>
            </li>
            <li>
              <Link to="/count1">Count1</Link>
            </li>
            <li>
              <Link to="/Todo">Todo</Link>
            </li>

            <li>
              <Link to="/state-props">State vs Props</Link>
            </li>
            <li>
              <Link to="/Lifting-State">Lifting State</Link>
            </li>
          </ul>
          
        </nav>
        {/* <button onClick={() => setShow(!show)}>Toggle</button> */}
         </div>

        <Routes>
          <Route path="/home" element={<Home isVisible={show} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/count" element={<Count />} />
          <Route path="/count1" element={<Count1 />} />
          <Route path="/Todo" element={<Todo />} />
          <Route path="/state-props" element={<Stateprops />} />
          <Route path="/Lifting-State" element={<LiftingState />} />
        </Routes>
      
    </BrowserRouter>
  );
}

function Home({ isVisible }) {
  return (
    <div>
      {isVisible && <h1> this is home page</h1>}
      <p>This is home page paragraph</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h1>This is contact page</h1>
      <p>This is paragraph</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>This is about page</h1>
      <p>This is paragraph</p>
    </div>
  );
}

function Count() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component has been mounted");
  }, []);

  useEffect(() => {
    console.log("Count has been updated");
  }, [count]);

  return (
    <h1 onClick={() => setCount(c => c + 1)}>
      Count {count}
    </h1>
  );
}



function Count1(){
  const[count , setCount] = useState(0);

  useEffect(()=> {
    const timer = setInterval(()=> {
      setCount(prev => prev+1);
    },1000);

    
    return() => clearInterval(timer)
  },[])
  
  useEffect(()=> {
    console.log("count is updated")
  },[count]);

  return(
    <div><h1>TIMER {count}</h1></div>
  );
}

function Todo(){

    const[list , setList] = useState([]);    //  yeh input box ka text hota hai
    const[title , setTitle] = useState("");   //isme todo ka data array me hota hai
    const[id , setId] = useState("");         // error message ko show krne ke liye hai
    const[error , setError] = useState("");
   
    const getList = () => {
        fetch("http://localhost:5000/todo")
        .then((res) => res.json())
        .then((data) => setList(data.data))
        .catch((err) => console.error(err));
    }
    useEffect(() => {
        getList();
    },[]);
    
    
    
    const handleSubmit = (e) => { 
        e.preventDefault();      //form submit hone par page reload na ho
        if(!title){ 
            setError("Please fill the title"); 
               
        }else{
            if(id){
                setList(list.map(todo =>
                    todo.id === id ? {...todo , title: title} : todo
                ))
            } else{
                const newTodo = {  // new object 
                    id : Date.now(), // unique id
                    title : title, 
                    isDone : false
                }
                setList([...list ,newTodo]); // purana list copy and new title update krta hai
            }
            setError("");
        }
        setTitle("");
        setId("");
        setError("");
    }

    const handleStatus =(id) => {
       setList(list.map(todo =>
        todo.id === id ? {...todo , isDone:true} : todo
       ));
    }

    const deleteItem =(id) => {         // jis id ko delete karna hai usko filter kr deta hai baki sab reh jata hai
        const updatedList = list.filter((item) =>
            item.id !== id);
            setList(updatedList);
    }
   
    const handleEdit = (id, title) => {
        const data = list.find((item) => 
            item.id === id);
        setTitle(data.title);
        setId(id);
    }

    return(
        <div className="container mt-5" style={{background: 'linear-gradient(to right, #e3f2fd, #ffffff)'}}>
            <div className="row justify-content-center">
                <div className="col-md-4 col-6 col-3">
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title">
                                <h2 className="text-center mb-2 fw-bold text-primary">Todo List</h2>
                            </div>
                        </div>
                        <div className="card-body">
                            <form  method="post" onSubmit={handleSubmit}>
                                <div className="mb-2">
                                    <input type="text"
                                    placeholder='Enter the title'
                                    value={title}
                                    className={`form-control shadow-sm rounded-pill ${error && "is-invalid"}`}
                                    onChange={(e) => setTitle(e.target.value)}
                                    />
                                     {error && <span className='text-danger'>{error}</span>}
                                </div>
                                <div className="mb-2">
                                    <button type='submit' className='btn btn-success'>Submit</button>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="card bg-light rounded-4 shadow-sm my-4 " >
                        <div className="card-body">
                            {/* {list.length > 0 && <pre>{JSON.stringify(list,null,2)}</pre>} */}
                            <ul className='list-group'>
                                {
                                    list.length>0 ? list.map((list , index) => (
                                        <li className='list-group-item d-flex justify-content-center' key={index}>
                                            <span>{list.title}</span>
                                            <div>
                                                {list.isDone
                                                ?<span className='badge bg-success text-muted'>Done</span>
                                                :<button className='btn btn-primary btn-sm mx-2 me-2' onClick={() => handleStatus(list.id)}>Done</button>}
                                                <button className='btn btn-danger btn-sm mx-2 me-2' onClick={() => deleteItem(list.id)}>Remove</button>
                                                <button className='btn btn-danger btn-sm mx-2' onClick ={() => handleEdit(list.id , list.title)}>Edit</button>
                                            </div>

                                        </li>
                                    ))
                                    :<p className='text-center'>List is Empty!</p>
                                }

                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App;






