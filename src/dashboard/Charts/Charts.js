import { Header } from "../../Add Property/Header"
import { Leftside } from "../../Add Property/Leftside"
import  BarChart from "./BarChart"
import Dounat  from "./Dounat"
import  Wow from "./Simple"
import ChartComponent from "./chart"
// import "../../Add Property/css/Add.css"
import { Axios } from "axios"
import { useEffect, useState } from "react"

export const Charts=()=>{
    const [options,setOptions]=useState()
    useEffect(() => {
        fetchData();
      }, []);
      
      const fetchData = async () => {
        try {
          const response = await Axios.get(
            "http://localhost:8070/apartment/sell/numOfApartmentTitle",
            {
              headers: {
                // 'Authorization': `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }
          );
          const Data = response.data
          console.log("Data with donut chart",Data)
          const apartment = Data[0]
          const vila = Data[1]
          const Office = Data[2]
    
          setOptions((prevOptions) => ({
            ...prevOptions,
            series: [
              Office ,
              apartment ,
              vila,
            ],
          }));
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };
    return(
        <>
        <br></br>
        <Header />
        <Leftside />
            <div className="dashdosh" style={{paddingTop:"120px"}}>
            <div className="chart-item">
            <ChartComponent />
            </div>
            <div className="chart-item">
            <BarChart />
            </div>
            <div className="chart-item">
            <Dounat Options={options} />
            </div>
            <div className="chart-item">
            <Wow />
            </div>
        </div>
      </>
    )
}