
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [orderStatus, setOrderStatus] = useState("Checking...");
  const [notificationStatus, setNotificationStatus] =
    useState("Checking...");

  useEffect(() => {

    axios.get("http://localhost:8081/api/health")
      .then(() => setOrderStatus("Connected"))
      .catch(() => setOrderStatus("Disconnected"));

    axios.get("http://localhost:8082/api/health")
      .then(() => setNotificationStatus("Connected"))
      .catch(() => setNotificationStatus("Disconnected"));

  }, []);

  return (
    <div className="container">

      <h1>Order Management System</h1>

      <p>React + Java Microservices + PostgreSQL</p>

      <div className="dashboard">

        <div className="card">
          <h2>Order Service</h2>
          <h3>{orderStatus}</h3>
          <p>Spring Boot - Port 8081</p>
        </div>

        <div className="card">
          <h2>Notification Service</h2>
          <h3>{notificationStatus}</h3>
          <p>Spring Boot - Port 8082</p>
        </div>

      </div>

      <div className="card">
        <h2>Project Status</h2>
        <p>Frontend: React + Vite</p>
        <p>Backend: Java 21 + Spring Boot 3</p>
        <p>Database: PostgreSQL</p>
        <p>Messaging: Apache Kafka (upcoming)</p>
        <p>Deployment: AWS EKS (upcoming)</p>
      </div>

    </div>
  );
}

export default App;
