import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts"


const data = [
  { name: "Patients", value: 40 },
  { name: "Doctors", value: 10 },
  { name: "Bills", value: 25 },
]


function Card({ title, value }) {

  return (

    <div className="bg-white/10 backdrop-blur p-4 rounded">

      <h2>{title}</h2>

      <p className="text-2xl">
        {value}
      </p>

    </div>

  )

}


function Dashboard() {

  return (

    <div>

      <h1 className="text-2xl mb-4">
        Dashboard
      </h1>


      <div className="grid grid-cols-3 gap-4 mb-6">

        <Card title="Patients" value="40" />
        <Card title="Doctors" value="10" />
        <Card title="Bills" value="25" />

      </div>


      <div className="bg-white/10 p-4 rounded">

        <BarChart
          width={400}
          height={300}
          data={data}
        >

          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar
            dataKey="value"
            fill="#06b6d4"
          />

        </BarChart>

      </div>

    </div>

  )

}

export default Dashboard