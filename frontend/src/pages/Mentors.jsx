import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Mentors() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Find a Peer Mentor</h1>
        <p className="mt-2 text-gray-600">
          Filter verified seniors and classmates by subject tags (DSA, DBMS, OS, CN) and book an available text-based slot.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["DSA", "DBMS", "Operating Systems", "Computer Networks"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-gray-200 text-gray-800 text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 bg-white border border-gray-200 rounded-lg p-6 text-sm text-gray-500">
          Mentor profiles and live booking slots will appear here once connected to the backend API.
        </div>
      </main>
      <Footer />
    </div>
  );
}
