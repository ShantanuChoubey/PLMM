import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600">
        <p>© 2027 PLMM. All rights reserved.</p>
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:text-gray-900">
            About
          </Link>
          <Link to="/mentors" className="hover:text-gray-900">
            Mentors
          </Link>
          <a
            href="https://github.com/ShantanuChoubey/PLMM"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-900"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
