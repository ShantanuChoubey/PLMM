import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
          Peer Learning &amp; Mentor Matching
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
          Book text-based peer mentoring sessions, keep organized session notes, and test your understanding with AI-generated post-session quizzes.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/mentors"
            className="px-6 py-3 rounded-md bg-gray-900 text-white font-medium hover:bg-gray-700 transition"
          >
            Find a Mentor
          </Link>
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-md border border-gray-300 bg-white text-gray-800 font-medium hover:bg-gray-100 transition"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}
