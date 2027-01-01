import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
        <p className="mt-2 text-gray-600">
          View your upcoming text-based mentoring sessions, session notes, and quick actions here.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Sessions</h2>
            <p className="mt-3 text-sm text-gray-500">
              No sessions booked yet. Head over to the Mentors page to book your first slot.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              <li>• Book a Peer Mentor</li>
              <li>• Generate Post-Session AI Quiz</li>
              <li>• Faculty Approval View (Faculty only)</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
