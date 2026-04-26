import { useState, useEffect } from "react"

function Appointment() {

  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    date: "",
    priority: "",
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
      "http://127.0.0.1:5000/appointments/"
    )

    const d = await r.json()

    setList(d)

  }


  useEffect(() => {
    load()
  }, [])



  const add = async () => {

    await fetch(
      "http://127.0.0.1:5000/appointments/",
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

      <h1>Appointments</h1>

      <input name="patient" placeholder="Patient" onChange={handle} className="bg-white text-black p-2"/>
      <input name="doctor" placeholder="Doctor" onChange={handle} className="bg-white text-black p-2"/>
      <input name="date" placeholder="Date" onChange={handle} className="bg-white text-black p-2"/>
      <input name="priority" placeholder="Priority" onChange={handle} className="bg-white text-black p-2"/>

      <button onClick={add}>
        Add
      </button>


      {list.map(a => (

        <div key={a[0]}>
          {a[1]} | {a[2]} | {a[3]} | {a[4]} | {a[5]}
        </div>

      ))}

    </div>

  )

}

export default Appointment