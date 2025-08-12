import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative w-full h-[90vh] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 px-6">
        <h1 className="text-4xl sm:text-6xl font-extrabold mb-4 drop-shadow-lg">
          Welcome to TAJ Blogs
        </h1>
        <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-6 drop-shadow-md">
          Your daily source of inspiring stories, creative ideas, and powerful
          insights — written just for you.
        </p>
        <Link
          href="/blogs"
          className="bg-yellow-500 text-black px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-400 transition-colors font-semibold"
        >
          Explore Blogs
        </Link>
      </div>
    </section>
  );
}
