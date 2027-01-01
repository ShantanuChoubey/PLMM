import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 text-center">Welcome to PLMM</h1>
          <p className="mt-2 text-sm text-gray-600 text-center">
            Sign in or create an account as a Mentee, Peer Mentor, or Faculty Supervisor.
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="you@gehu.ac.in"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
            <button
              type="button"
              className="w-full py-2.5 rounded-md bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition"
            >
              Continue (UI Placeholder)
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
