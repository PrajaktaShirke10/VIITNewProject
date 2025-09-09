import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import { Routes, Route } from "react-router-dom";
import "./styles.css";
import SignUp from "./components/SignUp";
import Student from "./components/Student";
import About from "./components/About";
import Admin from "./components/Admin";
import ViewCertificate from "./components/ViewCertificate";
import StudData from "./components/StudData";
import Studentoption from "./components/Studentoption";
import CreditStatus from "./components/CreditStatus";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/signup" element={<SignUp />}></Route>
        <Route path="/student" element={<Student />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/admin" element={<Admin />}></Route>
        <Route path="/viewcertificate" element={<ViewCertificate />}></Route>
        <Route path="/studData" element={<StudData />}></Route>
        <Route path="/studentoption" element={<Studentoption />}></Route>
        <Route path="/creditstatus" element={<CreditStatus />}></Route>
      </Routes>
    </>
  );
}
