import { Header } from "../Add Property/Header"
import { Leftside } from "../Add Property/Leftside"
import { FaLocationDot } from "react-icons/fa6"
import { LiaBedSolid } from "react-icons/lia"
import { MdOutlineBathtub } from "react-icons/md"
import { SlSizeFullscreen } from "react-icons/sl"
import { useState, useEffect } from "react"
import "../Home/home.css"
import axios from "../Home/api/axios"

function Fav() {
  const [favdata, setfavdata] = useState([])
  useEffect(() => {
    const favouritelist = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8070/apartment/sell/sellectAllfavouriteApartment",
          {
            headers: {
              Authorization: `Bearer ${sessionStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            params: {
              userId: sessionStorage.getItem("id"),
            },
          }
        )
        setfavdata(response.data.reverse())
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    favouritelist()
  }, [])

  useEffect(() => {
    console.log(favdata)
  }, [favdata])

  const handleScroll = (direction, index) => {
    const container = document.getElementById(`gallery-${index}`)
    const scrollAmount = 400
    container.scrollLeft += direction === "right" ? scrollAmount : -scrollAmount
  }

  return (
    <div>
      <div ></div>
      <br></br>
      <Header />
      <Leftside />
      <div style={{ paddingLeft: "80px", paddingTop: "80px",fontSize:"30px" }}>
        <h1>
          Favourites <i style={{ color: "red" }} class="fa-solid fa-heart"></i>
        </h1>
        {"  "}
      </div>

      <div className="articels">
        <div className="container">
          {/* Add */}
          {favdata.map((item, index) => (
            <div className="lable" key={index}>
              <span
                className="right"
                onClick={() => handleScroll("right", index)}
              >
                <i className="fa-solid fa-angle-right"></i>
              </span>
              <div className="gallery" id={`gallery-${index}`}>
                {item.images.map((image, imgIndex) => (
                  <img
                    key={imgIndex}
                    className="image"
                    src={image.imageUrl}
                    alt={`image-${imgIndex}`}
                  />
                ))}
              </div>
              <p className="price">
                {item.price} <cod> $</cod>{" "}
              </p>
              <p className="forsale">{item.propertyType}</p>
              <span
                className="left"
                onClick={() => handleScroll("left", index)}
              >
                <i className="fa-solid fa-angle-left"></i>
              </span>
              <div className="foter">
                <div className="text">
                  <h3> {favdata.title}</h3>
                  <div className="Details">
                    <div>
                      <FaLocationDot className="ICON" />
                    </div>
                    <p>{item.location}</p>
                  </div>
                </div>
                <div className="informations">
                  <div className="Details">
                    <div>
                      <LiaBedSolid className="ICON" />
                    </div>
                    <p>{item.bedrooms}</p>
                  </div>
                  <div className="Details">
                    <div>
                      <MdOutlineBathtub className="ICON" />
                    </div>
                    <p> {item.bathrooms} </p>
                  </div>
                  <div className="Details">
                    <SlSizeFullscreen className="ICON" />
                    <p style={{ marginLeft: "13px" }}>
                      {" "}
                      {item.area} <cod> sqft</cod>{" "}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Fav
