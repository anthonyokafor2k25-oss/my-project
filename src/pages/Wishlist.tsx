
import { Heart } from "lucide-react";

function Wishlist() {
  return (
    <section className="mx-auto min-h-[70vh] max-w-300 px-5 py-16">

      <div className="flex flex-col items-center justify-center gap-4 text-center">

        <Heart
          size={55}
          strokeWidth={1.2}
          className="text-gray-400"
        />

        <h1 className="text-3xl font-bold text-gray-900">
          My Wishlist
        </h1>

        <p className="text-sm text-gray-500">
          Your favourite products will appear here.
        </p>

      </div>

    </section>
  );
}

export default Wishlist;
