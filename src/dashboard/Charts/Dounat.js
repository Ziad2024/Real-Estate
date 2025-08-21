import { Axios } from "axios";
import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import useAuth from "../../custom-hook/useAuth";

export default function Dounat (){
  const {
    DonuatOptions
  } = useAuth();


  return (
    <div className="Dounat">
      <div className="row">
        <div className="mixed-chart">
          <Chart
            options={DonuatOptions}
            series={DonuatOptions.series}
            type="pie"
            width="500"
          />
        </div>
      </div>
    </div>
  );
};


