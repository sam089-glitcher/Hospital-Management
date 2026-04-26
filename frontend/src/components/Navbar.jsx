function Navbar({ role }) {

  return (

    <div className="w-full h-14 bg-white/10 backdrop-blur border-b border-white/20 flex items-center px-4 text-white">

      <h1 className="text-lg font-bold">
        Hospital HMS
      </h1>

      <div className="ml-auto">
        {role}
      </div>

    </div>

  )

}

export default Navbar