import LoginSection from '@/components/login/LoginSection';
import BreakingNews from '@/components/shared/BreakingNews'
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { GoArrowLeft } from 'react-icons/go';

const getNewsDetailsById = async (news_id) => {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/${news_id}`,
  );
  const data = await res.json();

  return data.data[0];
};

async function NewsDetailsPage({ params }) {
  const { id } = await params
  const newsDetails = await getNewsDetailsById(id)

  return (
    <div className='container mx-auto p-5 grid gap-10 grid-cols-12'>
      <div className='col-span-9 p-5 space-y-10'>
        <h4 className='text-2xl font-semibold mb-10 '>Dragon News</h4>
        <Image className='px-5' src={newsDetails.image_url} width={900} height={400} alt={newsDetails.title} />
        <h4 className='text-2xl font-bold leading-6 px-5'>{newsDetails.title}</h4>
        <p className='text-[16px] text-[#706F6F] px-5 leading-6'>{newsDetails.details}</p>
        <button className='flex gap-3 btn bg-rose-500 ml-5 text-white' >

          <GoArrowLeft size={24} className='my-auto' />
          <Link href={`/category/${newsDetails.category_id}`} className='text-white'>All news in this category</Link>
        </button>

      </div>
      <div className='col-span-3'>
        <LoginSection></LoginSection>
      </div>



    </div>
  )
}

export default NewsDetailsPage
