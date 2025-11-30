import React, { useState } from "react";

const App = () => {
  const [detail, setDetail] = useState('')
  
  const [tittle, setTittle] = useState('')
  const [task,setTask]=useState([])
  

  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task]
    copyTask.push({tittle,detail})
   setTask(copyTask)
// console.log(tittle,detail)
    
    setTittle('')
    setDetail('')
  }
  
  // Delete task Note
  const taskHandler = (idx) => {
    const copyTack = [...task]
    copyTack.splice(idx,1)
    setTask(copyTack)
    
  }

  return (
    
    <>
      <div className="  h-screen bg-black lg:flex ">
       
        <form onSubmit={(e) => {
          submitHandler(e)
        }} className="flex items-start gap-4  lg:w-1/2 flex-col  p-10 ">
           <h1 className="text-red-600 text-2xl font-bold">Add Notes</h1>
          {/* Pehala Input  for heading*/}
          <input type="text" placeholder="Enter note Heading" className="px-5 py-2 border-2 rounded text-white w-full  outline-none"
            onChange={(e) => {
              setTittle(e.target.value)
              
            }}
          value={tittle}
          
          />
          
          {/* Deatail bala input value */}
          <textarea type="text" placeholder="Write Detail" className="px-5 py-2 border-2 rounded text-white h-30  w-full outline-none flex-row"
            onChange={(e) => {
              setDetail(e.target.value)
              
          }}
          value={detail}
          />
          <button className="bg-white  active:bg-gray-800  text-black px-5 py-2  w-full">Add Notes</button>
         
        
        </form>
        {/* Left side Note section */}
        
        <div className="  lg:w-1/2   p-10  lg:border-l-2 border-amber-50">
           <h1 className=" text-3xl font-bold text-green-500">Recent Notes</h1>
          <div className="flex flex-wrap gap-5 mt-10   overflow-auto h-full scroll">

            {task.map(function ( elam,idx) {
              return <div className="  px-1 py-6 flex justify-between flex-col items-start pb-5 h-52   w-40 bg-white rounded  bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0uCsUIdj5r0jM5qU_J0_szbKwjjiqSFpAblv7DLm5_p4yjoK-CX0tATwN_TozOCiI4_E&usqp=CAU')] bg-cover bg-center " key={idx}>
                <div className=" ">
                   <h3 className="text-sm font-semibold">{elam.tittle}</h3>
                <p className="mt-2 leading-tight  tracking-tight text-gray-500 text-sm">{elam.detail }</p>
                </div>
                <button onClick={() => {
                  taskHandler(idx)
                }} className="w-full py-1  bg-red-500 text-white rounded cursor-pointer active:bg-green-400 text-xs font-bold">Delete</button>
              </div>
            
            })}
            
          
         </div>
         
        </div>
       
  </div>
    </>
  );
};

export default App;
