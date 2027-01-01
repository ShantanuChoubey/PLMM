import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AiQuiz() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900">AI Post-Session Quiz</h1>
        <p className="mt-2 text-gray-600">
          Paste your mentoring session notes below to generate 3–5 multiple-choice questions using the Gemini API.
        </p>

        <div className="mt-8 bg-white border border-gray-200 rounded-lg p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Session Notes
          </label>
          <textarea
            rows={5}
            placeholder="Paste key concepts discussed in your session..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
          <button
            type="button"
            className="mt-4 px-5 py-2.5 rounded-md bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition"
          >
            Generate AI Quiz (Placeholder)
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
