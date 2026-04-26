import { useState, useEffect } from "react"

function Income() {

  const [form, setForm] = useState({
    source: "",
    amount: "",
    date: "",
    note: "",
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
      "http://127.0.0.1:5000/income/"
    )

    const d = await r.json()

    setList(d)

  }


  useEffect(() => {
    load()
  }, [])



  // add income

  const add = async () => {

    await fetch(
      "http://127.0.0.1:5000/income/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    )

    setForm({
      source: "",
      amount: "",
      date: "",
      note: "",
    })

    load()

  }



  return (

    <div>

      <h1>Income</h1>


      <div className="grid grid-cols-4 gap-2">

        <input
          name="source"
          placeholder="Source"
          value={form.source}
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
          name="date"
          placeholder="Date"
          value={form.date}
          onChange={handle}
          className="bg-white text-black p-2"
        />

        <input
          name="note"
          placeholder="Note"
          value={form.note}
          onChange={handle}
          className="bg-white text-black p-2"
        />

      </div>


      <button
        onClick={add}
        className="bg-green-500 px-4 mt-2"
      >
        Add Income
      </button>


      <hr />


      {list.map(i => (

        <div key={i[0]}>

          {i[1]} | {i[2]} | {i[3]} | {i[4]}

        </div>

      ))}


    </div>

  )

}

export default Income