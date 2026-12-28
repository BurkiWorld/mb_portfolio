import { Link } from "react-router";

export function NotFound({ message = "Seite nicht gefunden" }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-4">
        <h1 className="text-xl sm:text-2xl">{message}</h1>
        <Link
          to="/"
          className="text-gray-500 hover:text-gray-900 text-sm sm:text-base">
          Zurück zur Startseite
        </Link>
      </div>
    </div>
  );
}
