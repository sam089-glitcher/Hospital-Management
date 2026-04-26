import { useState, useEffect } from "react"

function Patients() {

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    symptoms: "",
    doctor: "",
    date: "",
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
      "http://127.0.0.1:5000/patients/"
    )

    const d = await r.json()

    setList(d)

  }


  useEffect(() => {

    load()

  }, [])



  const add = async () => {

    await fetch(
      "http://127.0.0.1:5000/patients/",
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



  return (

    <div>

      <h1>Patients</h1>


      <div className="grid grid-cols-4 gap-2">

        <input name="name" placeholder="Name" onChange={handle} className="bg-white text-black p-2"/>
        <input name="age" placeholder="Age" onChange={handle} className="bg-white text-black p-2"/>
        <input name="gender" placeholder="Gender" onChange={handle} className="bg-white text-black p-2"/>
        <input name="phone" placeholder="Phone" onChange={handle} className="bg-white text-black p-2"/>
        <input name="address" placeholder="Address" onChange={handle} className="bg-white text-black p-2"/>
        <input name="symptoms" placeholder="Symptoms" onChange={handle} className="bg-white text-black p-2"/>
        <input name="doctor" placeholder="Doctor" onChange={handle} className="bg-white text-black p-2"/>
        <input name="date" placeholder="Date" onChange={handle} className="bg-white text-black p-2"/>

      </div>


      <button
        onClick={add}
        className="bg-cyan-500 px-4 mt-2"
      >
        Add
      </button>


      <hr />


      {list.map(p => (

        <div key={p[0]}>

          {p[1]} | {p[2]} | {p[3]} | {p[4]} | {p[5]}

        </div>

      ))}

    </div>

  )

}

export default Patients