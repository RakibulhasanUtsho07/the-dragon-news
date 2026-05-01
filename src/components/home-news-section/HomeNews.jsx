import Image from "next/image";
import Link from "next/link";
import { CiShare2 } from "react-icons/ci";
import { IoStar } from "react-icons/io5";
import { TfiTag } from "react-icons/tfi";
import { TiEye } from "react-icons/ti";

const getNewsByCategoryId = async (category_id) => {
    const res = await fetch(
        `https://openapi.programming-hero.com/api/news/category/${category_id}`,
    );
    const data = await res.json();

    return data.data;
};


async function HomeNews({ id }) {
    const newses = await getNewsByCategoryId(id)
    console.log(newses)
    return (
        <div className="space-y-6 pt-5">
            {
                newses.map((news, index) =>
                    <div className="space-y-4" key={index}>
                        <div className="flex justify-between p-3  bg-gray-200 rounded">
                            <div className="flex gap-2">
                                <Image className="rounded-full" src={news.author?.img} width={50} height={50} alt={news.author?.name} />
                                <span>
                                    <p>{news.author.name}</p>
                                    <p>{news.author?.published_date}</p>
                                </span>


                            </div>
                            <div className="flex gap-2 my-auto">
                                <TfiTag size={30} />
                                <CiShare2 size={30} />
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold px-5">{news.title}</h2>
                        <Image className="w-full px-5" src={news.image_url}  width={580} height={220} alt={news.title}/>
                        <div className="px-5">
                            <p className="text-[16px] text-[#706F6F] leading-7  line-clamp-3 mb-1">{news.details}</p>
                            <Link href={`/news/${news._id}`} className="text-xl font-semibold text-orange-400">Read More</Link>
                        </div>
                        <hr className="mx-5 border border-t-red-100 border-gray-200" />
                        <div className="flex justify-between px-5 mb-5">
                            <div className="flex gap-2">
                                <IoStar className="text-orange-500" size={24} />
                                <p className="text-xl font-semibold">{news.rating.number}</p>
                            </div>
                            <div className="flex gap-2">
                                <TiEye size={24} />
                                <p className="text-xl font-semibold">{news.total_view}</p>
                            </div>
                        </div>

                    </div>)
            }
        </div>
    )
}

export default HomeNews
