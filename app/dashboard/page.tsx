import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Chart from "../components/Chart";
import UserTable from "../components/UserTable";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <Chart />
          <UserTable />
        </div>
      </div>
    </div>
  );
}
