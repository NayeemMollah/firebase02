import React, { useEffect, useState } from 'react'
import { getDatabase, ref, set, push, onValue, remove } from "firebase/database";


const ToDo = () => {

    const [task, setTask] = useState("")
    const [taskerror, setTaskerror] = useState("")
    const db = getDatabase();
    const [viewTask, setViewTask] = useState([])

    const handleTaskInput = (e) => {
        //   console.log(e.target.value);
        setTask(e.target.value)
    }


    const handleTaskBtn = () => {
        // alert(task)
        if (!task) {
            setTaskerror("Task is missing")
        }
        else {
            set(push(ref(db, 'totask/')), {
                name: task,

            }).then(
              setTask("")
            ).catch();
        }

    };

    useEffect(() => {
        const todoTaskRef = ref(db, 'totask/');
        onValue(todoTaskRef, (snapshot) => {
            // const data = snapshot.val();
            // console.log(snapshot.val());
            let arr = []
            snapshot.forEach((item) => {

                arr.push({...item.val(), id:item.key})

            })
            setViewTask(arr)

            // console.log(arr);
        });

    }, [])

    const handledeletbtn = (id)=>{
        remove(ref(db, 'totask/' + id))
    }


    return (
        <>
            <div className="bg-blue-800 py-[100px] mt-3.5">
                <div className="max-w-[1170px] m-auto">
                    <div className="max-w-[600px] bg-amber-500 mx-auto text-center ">


                        <input onChange={handleTaskInput} type="text" value={task} placeholder='Task Name' className='bg-white text-center text-black text-[20px] w-[500px] py-3 mt-3.5 mb-3.5' />
                        {taskerror &&
                            <div className="bg-red-600 py-4 text-center w-[500px] m-auto ">{taskerror}</div>
                        }
                        <button onClick={handleTaskBtn} className='bg-white text-center text-black cursor-pointer text-[20px] w-[500px] py-3 mt-3.5 mb-3.5'>Submite</button>


                    </div>
                    {/* ============================= */}
                    <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-3.5">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Product name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Color
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Category
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Price
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                            

                                    <ul className="space-y-4 mt-2.5">
                                     {viewTask.map((item, i) => (
                                        <li className="flex justify-between items-center border rounded px-4 py-2 bg-gray-50">
                                            <span className="text-gray-800">{i+1}. {item.name}</span>
                                            <div className="space-x-2">
                                                <button className="text-blue-500 hover:underline">Edit</button>
                                                <button onClick={()=>handledeletbtn(item.id)} className="text-red-500 cursor-pointer hover:underline">Delete</button>
                                            </div>
                                        </li>
                                     ))}
                                        {/* Add more static task items here */}
                                    </ul>
                            </tbody>
                        </table>
                    </div>

                    {/* ============================= */}
                </div>

            </div>
        </>
    )
}

export default ToDo