import { useState } from "react"

import Layout from "./components/Layout"

import Login from "./pages/Login"
import Register from "./pages/Register"

import Dashboard from "./pages/Dashboard"
import Patients from "./Patients"
import Doctors from "./pages/Doctors"
import Appointments from "./pages/Appointments"

import OPD from "./pages/OPD"
import IPD from "./pages/IPD"
import OT from "./pages/OT"
import Pathology from "./pages/Pathology"
import Radiology from "./pages/Radiology"
import Pharmacy from "./pages/Pharmacy"
import BloodBank from "./pages/BloodBank"

import Billing from "./pages/Billing"
import Income from "./pages/Income"
import Payroll from "./pages/Payroll"
import Inventory from "./pages/Inventory"
import TPA from "./pages/TPA"
import Referral from "./pages/Referral"
import Roster from "./pages/Roster"
import Leave from "./pages/Leave"


function App() {

  const [login, setLogin] = useState(false)
  const [page, setPage] = useState("login")
  const [role, setRole] = useState("Admin")


  if (!login) {

    if (page === "register")
      return <Register setPage={setPage} />

    return (
      <Login
        setLogin={setLogin}
        setRole={setRole}
        setPage={setPage}
      />
    )

  }


  return (

    <Layout setPage={setPage} role={role}>

      {page === "dashboard" && <Dashboard />}
      {page === "patients" && <Patients />}
      {page === "doctors" && <Doctors />}
      {page === "appointments" && <Appointments />}

      {page === "opd" && <OPD />}
      {page === "ipd" && <IPD />}
      {page === "ot" && <OT />}
      {page === "pathology" && <Pathology />}
      {page === "radiology" && <Radiology />}
      {page === "pharmacy" && <Pharmacy />}
      {page === "blood" && <BloodBank />}

      {page === "billing" && <Billing />}
      {page === "income" && <Income />}
      {page === "payroll" && <Payroll />}
      {page === "inventory" && <Inventory />}
      {page === "tpa" && <TPA />}
      {page === "referral" && <Referral />}
      {page === "roster" && <Roster />}
      {page === "leave" && <Leave />}

    </Layout>

  )

}

export default App