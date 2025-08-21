import { Appcontext } from "../App";
import { useContext, useEffect, useState } from "react";
import {  useNavigate } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import { FaChartPie } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { CiSettings } from "react-icons/ci";
import { IoIosAddCircle } from "react-icons/io";
import { FaHome } from "react-icons/fa";


export const Leftside = () => {
  const { leftsideRef,isLeftOpen,setIsLeftOpen} = useContext(Appcontext);
  const navigate = useNavigate();

  return (
    <div
      className={`fixed top-0 left-0 h-[100%] z-30 bg-leftBarColor w-[75px] max-w-[75px] transition-transform transform ${!isLeftOpen ? " translate-x-0 block" : " -translate-x-full block" } sm:translate-x-0  `}
      ref={leftsideRef}
    >
      <div className="flex flex-col justify-between h-full w-full ">
        <ul className="cursor-pointer text-white">
          <li className="logo bg-homeColor" onClick={()=> navigate("/")}>
            <FaHome size={35} className=" m-auto h-[60px] text-white"/>
          </li>
          <li className="add btnleft" onClick={() => navigate("/add")}>
            <IoIosAddCircle size={20}/>
              <p className=" text-sm sm:text-base capitalize">add </p>
          </li>
          <li className="btnleft" onClick={() => navigate("/setting")}>
              <CgProfile size={20} />
              <p className=" text-sm sm:text-basecapitalize">Profile</p>
          </li>
          {sessionStorage.getItem("username") &&
          <li className="btnleft" onClick={() => navigate("/profile")}>
              <CiSettings size={20} />
              <p className=" text-sm sm:text-base capitalize">Setting</p>
          </li>
          }
          {sessionStorage.getItem("role") === "ADMIN" && (
            <li className="btnleft" onClick={() => navigate("/dash")}>
                <RxDashboard />
                <p className=" text-sm sm:text-base capitalize">Dash Board</p>
            </li>
          )}
          {sessionStorage.getItem("role") === "ADMIN" && (
            <li className="btnleft" onClick={() => navigate("/Charts")}>
                  <FaChartPie />
                  <p className=" text-sm sm:text-base capitalize">Statistics</p>
            </li>
          )}
        </ul>
        <span className=" text-white cursor-pointer mx-auto p-2 sm:hidden block"
        onClick={()=> setIsLeftOpen(!isLeftOpen)} >
          Close
        </span>
      </div>
    </div>
  );
};
