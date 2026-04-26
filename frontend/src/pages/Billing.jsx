import { useState, useEffect } from "react"

function Billing() {

  const [form, setForm] = useState({
    patient: "",
    amount: "",
    tax: "",
  })

  const [list, setList] = useState([])


  // handle input

  const handle = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })

  }


  // load data

  const load = async () => {

    const r = await fetch(
      "http://127.0.0.1:5000/billing/"
    )

    const d = await r.json()

    setList(d)

  }


  useEffect(() => {
    load()
  }, [])



  // add bill

  const add = async () => {

    await fetch(
      "http://127.0.0.1:5000/billing/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    )

    setForm({
      patient: "",
      amount: "",
      tax: "",
    })

    load()

  }



  return (

    <div>

      <h1>Billing</h1>


      <div className="grid grid-cols-3 gap-2">

        <input
          name="patient"
          placeholder="Patient"
          value={form.patient}
          onChange={handle}
          className="bg-white text-black p-2"
        />

        <input
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handle}
          className="bg-white text-black p-2"
        />

        <input
          name="tax"
          placeholder="Tax"
          value={form.tax}
          onChange={handle}
          className="bg-white text-black p-2"
        />

      </div>


      <button
        onClick={add}
        className="bg-cyan-500 px-4 mt-2"
      >
        Add Bill
      </button>


      <hr />


      {list.map(b => (

        <div key={b[0]}>

          {b[1]} | {b[2]} | {b[3]} | {b[4]}

        </div>

      ))}


    </div>

  )

}

export default Billing