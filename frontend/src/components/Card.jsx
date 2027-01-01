import { Link } from "react-router-dom";

export default function Card({ title, description, image, actionLabel, actionTo }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm flex flex-col">
      {image ? (
        <img src={image} alt={title} className="w-full h-44 object-cover" />
      ) : (
        <div className="w-full h-44 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
          Preview
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="mt-2 text-sm text-gray-600 flex-1">{description}</p>

        {actionLabel && actionTo && (
          <Link
            to={actionTo}
            className="mt-4 inline-block text-sm font-medium text-gray-900 hover:underline"
          >
            {actionLabel} →
          </Link>
        )}
      </div>
    </div>
  );
}
