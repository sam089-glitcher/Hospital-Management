import { useState } from "react"

function Register({ setPage }) {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("Admin")
  const [loading, setLoading] = useState(false)


  const register = async () => {

    setLoading(true)

    try {

      const r = await fetch(
        "http://127.0.0.1:5000/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
            role,
          }),
        }
      )

      const d = await r.json()

      if (d.msg) {

        alert("Registered Successfully")

        setPage("login")

      } else {

        alert("Register failed")

      }

    } catch (err) {

      alert("Server error")

    }

    setLoading(false)

  }


  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">

      <div className="bg-slate-800 p-8 rounded-xl shadow-lg w-96 text-white">

        <h2 className="text-2xl font-bold mb-4 text-center text-green-400">
          Register User
        </h2>


        <input
          className="w-full p-2 mb-3 text-black rounded"
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />


        <input
          className="w-full p-2 mb-3 text-black rounded"
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />


        <select
          className="w-full p-2 mb-3 text-black rounded"
          onChange={e => setRole(e.target.value)}
        >

          <option>Super Admin</option>
          <option>Admin</option>
          <option>Doctor</option>
          <option>Accountant</option>
          <option>Pathologist</option>
          <option>Radiologist</option>
          <option>Receptionist</option>
          <option>Patient</option>

        </select>


        <button
          className="w-full bg-green-500 hover:bg-green-600 p-2 rounded mb-2"
          onClick={register}
          disabled={loading}
        >
          {loading ? "Registering..." : "Register"}
        </button>


        <button
          className="w-full bg-gray-600 hover:bg-gray-700 p-2 rounded"
          onClick={() => setPage("login")}
        >
          Back to Login
        </button>

      </div>

    </div>

  )

}

export default Register