import { useState } from "react"

function Login({ setLogin, setRole, setPage }) {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)


  const login = async () => {

    setLoading(true)

    try {

      const r = await fetch(
        "http://127.0.0.1:5000/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      )

      const d = await r.json()

      if (d.success) {

        // SAVE TOKEN
        localStorage.setItem("token", d.token)

        // SAVE ROLE
        setRole(d.role)

        setLogin(true)

      } else {

        alert("Wrong username or password")

      }

    } catch (err) {

      alert("Server error")

    }

    setLoading(false)

  }


  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">

      <div className="bg-slate-800 p-8 rounded-xl shadow-lg w-80 text-white">

        <h2 className="text-2xl mb-4 font-bold text-center text-cyan-400">
          Hospital Login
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


        <button
          className="w-full bg-cyan-500 hover:bg-cyan-600 p-2 rounded mb-2"
          onClick={login}
          disabled={loading}
        >
          {loading ? "Loading..." : "Login"}
        </button>


        <button
          className="w-full bg-gray-600 hover:bg-gray-700 p-2 rounded"
          onClick={() => setPage("register")}
        >
          Register
        </button>

      </div>

    </div>

  )

}

export default Login