import React from 'react'

function App() {
  const myName = "Roshani";
  const num1=10;
  const num2=20;
  const student = {roll : 101 ,name : "Rakhi",age : 25,marks : 78};
  const names=['AA','BB','CC'];
 

  function fun1(){
    return "ok";

  }
  const fun2 =() => {
    return "function as variable";
  }
 const fun3 =()=> {
  alert('hiiiii')
 };
  return (
    <>
    <button onClick = {fun3}>click me</button>
    <h1>{fun1()}</h1>
    <hr/>
    <h2>{fun2()}</h2>
    <h2> hello {myName}</h2>
    <hr/>
    <h2>Addition :{num1+num2}</h2>
    <hr/>
    <h2>Student info</h2>
    <hr/>
    Name : {student.name}
    <hr/>
    roll : {student.roll}
    <hr/>
    marks :{student.marks}
    <hr/>

    <ul>
      {
        names.map((name) => (
          <li>{name}</li>

        ))
      }
    </ul>
    </>
  );
}

export default App;
