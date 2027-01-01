import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <Hero />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            How PLMM Helps You Learn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              title="Book Verified Mentors"
              description="Discover seniors and skilled classmates by subject and book scheduled text-based doubt-clearing slots."
              actionLabel="Browse Mentors"
              actionTo="/mentors"
            />
            <Card
              title="Session Notes"
              description="Keep clear, organized notes from every mentoring session so you can revise key concepts anytime."
              actionLabel="View Dashboard"
              actionTo="/dashboard"
            />
            <Card
              title="AI Post-Session Quiz"
              description="Paste your session notes to generate 3–5 quick MCQs using the Gemini API and verify your understanding."
              actionLabel="Try AI Quiz"
              actionTo="/ai-quiz"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
