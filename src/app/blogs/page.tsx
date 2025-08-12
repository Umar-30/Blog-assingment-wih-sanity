import Image from "next/image";
import { client } from "@/sanity/lib/client";
import Link from "next/link";

export interface Blog {
  heading: string;
  description: string;
  slug: string;
  imageUrl: string;
}

export default async function Home() {
  const data: Blog[] = await client.fetch(`*[_type == "blog"]{
    heading,
    description,
    "slug":slug.current,
    "imageUrl":image.asset->url
  }`);

  return (
    <div className="min-h-screen flex flex-col items-center gap-8 sm:gap-12 p-4 sm:p-8 bg-yellow-100">
      
      {/* Main Blog Heading */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 font-serif text-center">
        📚 Welcome to My Blog
      </h1>
      <p className="text-gray-600 text-center max-w-2xl text-sm sm:text-base px-2">
        Explore interesting stories, ideas, and articles written with passion and creativity.
      </p>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full justify-items-center">
        {data.map((blog, index) => (
          <Link key={index} href={`/blog/${blog.slug}`} className="w-full max-w-sm">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 active:scale-100 transition-transform cursor-pointer flex flex-col h-full">
              
              {/* Image */}
              <Image
                src={blog.imageUrl}
                alt={blog.heading}
                height={200}
                width={400}
                className="w-full h-48 object-cover"
              />
              
              {/* Text */}
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-lg sm:text-xl font-bold font-serif text-gray-800 mb-2">
                  {blog.heading}
                </h2>
                <p className="text-sm sm:text-base text-gray-600 line-clamp-3">
                  {blog.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
