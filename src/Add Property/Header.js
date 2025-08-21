import { Appcontext } from "../App";
import { useContext, useEffect, useState } from "react";
import UserMenu from "./UserMenu/user";
import Axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import { IoMdNotifications } from "react-icons/io";

export const Header = () => {
  const { isLeftOpen, setIsLeftOpen } = useContext(Appcontext);
  const [noitify, setNotification] = useState([]);
  const [NewNoitify, setnew] = useState([]);
  const [openNotify, setopenNotify] = useState(false);
  const navigate = useNavigate();



  const notification = async () => {
    try {
      const response = await Axios.get(
        "http://localhost:8070/dashboard/showMessages",
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          params: {
            userName: sessionStorage.getItem("username"),
          },
        }
      );

      setNotification(response.data.reverse());
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handlePayment = () => {
    navigate("/payment");
  };

  const hanleNotification = async () => {
    const userName = sessionStorage.getItem("username");
    try {
      const response = await Axios.post(
        `http://localhost:8070/dashboard/editMessageStatus?userName=${userName}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        }
      );

      setopenNotify(!openNotify);
      setnew([]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  console.log(sessionStorage.getItem("username"));

  async function tripleNotify() {
    try {
      const [data1, data2] = await Promise.all([
        fetch(
          `http://localhost:8070/dashboard/showWhoAddMyApartmentToFavList?userName=${sessionStorage.getItem(
            "username"
          )}`
        ),
        fetch(
          `http://localhost:8070/dashboard/showWhoViewMyApartment?userName=${sessionStorage.getItem(
            "username"
          )}`
        ),
      ]);

      const responseData1 = await data1.json();
      const responseData2 = await data2.json();
      responseData1.reverse();
      responseData2.reverse();

      setNotification((prev) => [...prev, ...responseData1, ...responseData2]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  useEffect(() => {
    tripleNotify();
    notification();
  }, []);

  useEffect(() => {
    const filteredNotifications = noitify?.filter((user) => !user.isRead);
    setnew(filteredNotifications);
  }, [noitify]);

  return (
    <nav className="fixed top-0 left-0 flex items-center justify-between w-full h-[60px] max-h-[60px] bg-white shadow-xl">
      <div className="h-full">
        <div className="menu px-4 py-[15px] hover:bg-gray-200 transition-all duration-300 cursor-pointer block sm:hidden " onClick={()=> setIsLeftOpen(!isLeftOpen)}>
          <IoMenu size={30}/>
        </div>
      </div>
      <div className="profile flex items-center gap-3">
        <div className="notify relative px-4 py-[17.5px] hover:bg-gray-200 transition-all max-h-full duration-300 cursor-pointer  ">
          <div className="relative">
            <IoMdNotifications size={25}/>
          {NewNoitify.length !== 0 && (
            <span className="length absolute top-0 right-0 bg-red-600 rounded-full text-[10px] w-fit h-fit px-1">{NewNoitify.length} </span>
          )}
          </div>
          {/* {openNotify && ( */}
            <div className="absolute bottom-3 left-0">
              {noitify?.map((user) => {
                console.log(user.isRead);
                return (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "8px",
                    }}
                  >
                    <p
                      style={{
                        fontWeight: user.isRead ? "bold" : "",
                        color: user.isRead ? "#999" : "black",
                      }}
                    >
                      {" "}
                      {user.message} {user.isAccepted && "Pay to Advertise"}{" "}
                    </p>
                    {user.isAccepted === "Accepted" && (
                      <button
                        onClick={handlePayment}
                        style={{ backgroundColor: "gray", marginTop: "4px" }}
                      >
                        Pay Here
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          {/* )} */}
        </div>
        <UserMenu />
      </div>
    </nav>
  );
};
