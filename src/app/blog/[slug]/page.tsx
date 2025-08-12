import React from 'react';
import Image from 'next/image';
import { client } from '@/sanity/lib/client';
import { Blog } from "@/app/blogs/page";


interface Params {
    params:{
        slug:string
    }
}


const BlogPost = async (params:Params) => {
const {slug} = params.params;

    const data:Blog = await client.fetch(`*[_type == "blog" && slug.current == $slug]{
    heading,
      description,
      "slug":slug.current,
    "imageUrl":image.asset->url
  }[0]`,{slug})

  return (
    <main className='max-w-5xl my-20 shadow-xl rounded-lg mx-auto p-4 flex flex-col items-center'>
        <div>
            <Image className="rounded-lg object-cover h-[40rem]" src={data.imageUrl} alt={data.heading} height={900} width={1710} />
        </div>
        <div>
            <h2 className='text-3xl font-bold my-10 font-serif'>
                {data.heading}
            </h2>
            <p className='text-lg font-sans'>
                {data.description}
            </p>
        </div>
    </main>
  )
}

export default BlogPost