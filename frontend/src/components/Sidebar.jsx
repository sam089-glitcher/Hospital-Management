import {
  FaChartBar,
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaFlask,
  FaXRay,
  FaCapsules,
  FaTint,
  FaMoneyBill,
  FaBoxes,
  FaUsers,
  FaClock,
  FaFileInvoice,
} from "react-icons/fa"


function Sidebar({ setPage, role }) {

  const btn =
    "flex items-center gap-3 p-2 rounded hover:bg-white/10 transition"


  return (

    <div className="w-64 min-h-screen backdrop-blur-lg bg-white/10 text-white p-4 border-r border-white/20 overflow-y-auto">

      <h1 className="text-xl text-cyan-400 mb-4 font-bold">
        {role} Panel
      </h1>


      {/* Dashboard */}

      <button
        className={btn}
        onClick={() => setPage("dashboard")}
      >
        <FaChartBar /> Dashboard
      </button>


      <button
        className={btn}
        onClick={() => setPage("patients")}
      >
        <FaUserInjured /> Patients
      </button>


      <button
        className={btn}
        onClick={() => setPage("doctors")}
      >
        <FaUserMd /> Doctors
      </button>


      <button
        className={btn}
        onClick={() => setPage("appointments")}
      >
        <FaCalendarCheck /> Appointments
      </button>


      <hr className="my-3 border-white/20" />


      <p className="text-gray-300 text-sm mb-1">
        Clinical
      </p>


      <button className={btn} onClick={() => setPage("opd")}>
        <FaUserMd /> OPD
      </button>

      <button className={btn} onClick={() => setPage("ipd")}>
        <FaUserMd /> IPD
      </button>

      <button className={btn} onClick={() => setPage("ot")}>
        <FaClock /> OT
      </button>

      <button className={btn} onClick={() => setPage("pathology")}>
        <FaFlask /> Pathology
      </button>

      <button className={btn} onClick={() => setPage("radiology")}>
        <FaXRay /> Radiology
      </button>

      <button className={btn} onClick={() => setPage("pharmacy")}>
        <FaCapsules /> Pharmacy
      </button>

      <button className={btn} onClick={() => setPage("blood")}>
        <FaTint /> Blood Bank
      </button>


      <hr className="my-3 border-white/20" />


      <p className="text-gray-300 text-sm mb-1">
        Finance / Admin
      </p>


      <button className={btn} onClick={() => setPage("billing")}>
        <FaFileInvoice /> Billing
      </button>

      <button className={btn} onClick={() => setPage("income")}>
        <FaMoneyBill /> Income
      </button>

      <button className={btn} onClick={() => setPage("payroll")}>
        <FaUsers /> Payroll
      </button>

      <button className={btn} onClick={() => setPage("inventory")}>
        <FaBoxes /> Inventory
      </button>

      <button className={btn} onClick={() => setPage("tpa")}>
        <FaUsers /> TPA
      </button>

      <button className={btn} onClick={() => setPage("referral")}>
        <FaUsers /> Referral
      </button>

      <button className={btn} onClick={() => setPage("roster")}>
        <FaClock /> Roster
      </button>

      <button className={btn} onClick={() => setPage("leave")}>
        <FaUsers /> Leave
      </button>

    </div>

  )

}

export default Sidebar