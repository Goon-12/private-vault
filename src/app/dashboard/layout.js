import Navbar from "../../components/navbar";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </div>
    </ProtectedRoute>
  );
}
