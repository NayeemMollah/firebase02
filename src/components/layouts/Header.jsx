import React from 'react'
import { FaFire } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <>
            <div className="bg-amber-400 py-[30px]">
                <div className="max-w-[1170px] m-auto">
                    <div className="flex items-center">
                        <div className="">
                            <FaFire className='w-[70px] h-[70px]' />
                        </div>
                        <div className="mx-auto">
                            <ul className='flex gap-x-6'>
                                <Link to={"/"}>
                                <li className='text-white font-medium text-[30px]'>Home</li>
                                </Link>
                                <Link to={"/todo"}>
                                <li className='text-white font-medium text-[30px]'>ToDo</li>
                                </Link>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header