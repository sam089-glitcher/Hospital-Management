import { useState, useEffect } from "react"

function Doctors() {

  const [form, setForm] = useState({
    name: "",
    specialization: "",
    phone: "",
    email: "",
    fees: "",
  })

  const [list, setList] = useState([])


  const handle = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })

  }


  const load = async () => {

    const r = await fetch(
      "http://127.0.0.1:5000/doctors/"
    )

    const d = await r.json()

    setList(d)

  }

  useEffect(() => {
    load()
  }, [])



  const add = async () => {

    await fetch(
      "http://127.0.0.1:5000/doctors/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    )

    load()

  }



  const del = async (id) => {

    await fetch(
      "http://127.0.0.1:5000/doctors/" + id,
      {
        method: "DELETE",
      }
    )

    load()

  }



  return (

    <div>

      <h1 className="text-2xl mb-4">
        Doctors
      </h1>


      {/* FORM */}

      <div className="grid grid-cols-3 gap-3 mb-4">

        <input
          name="name"
          placeholder="Name"
          onChange={handle}
          className="bg-white text-black p-2 rounded"
        />

        <input
          name="specialization"
          placeholder="Specialization"
          onChange={handle}
          className="bg-white text-black p-2 rounded"
        />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handle}
          className="bg-white text-black p-2 rounded"
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handle}
          className="bg-white text-black p-2 rounded"
        />

        <input
          name="fees"
          placeholder="Fees"
          onChange={handle}
          className="bg-white text-black p-2 rounded"
        />

        <button
          onClick={add}
          className="bg-cyan-500 rounded"
        >
          Add
        </button>

      </div>


      {/* LIST */}

      <div>

        {list.map(d => (

          <div
            key={d[0]}
            className="bg-white/10 p-2 mb-2 rounded"
          >

            {d[1]} | {d[2]} | {d[3]}

            <button
              onClick={() => del(d[0])}
              className="bg-red-500 ml-2 px-2"
            >
              Delete
            </button>

          </div>

        ))}

      </div>


    </div>

  )

}

export default Doctors