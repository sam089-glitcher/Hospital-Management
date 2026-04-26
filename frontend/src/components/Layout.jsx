import Sidebar from "./Sidebar"
import Navbar from "./Navbar"

function Layout({ children, setPage, role }) {

  return (

    <div className="flex min-h-screen bg-slate-900">

      <Sidebar setPage={setPage} role={role} />

      <div className="flex-1 flex flex-col">

        <Navbar role={role} />

        <div className="p-4 text-white">
          {children}
        </div>

      </div>

    </div>

  )

}

export default Layout