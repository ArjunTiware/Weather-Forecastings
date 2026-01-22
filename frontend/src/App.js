import { useState, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import WeatherDashboard from "@/components/WeatherDashboard";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  return (
    <div className="App">
      <WeatherDashboard />
    </div>
  );
}

export default App;