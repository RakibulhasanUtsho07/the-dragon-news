import Link from "next/link";

const category = async () => {
    const res = await fetch(
        "https://openapi.programming-hero.com/api/news/categories",
    );
    const data = await res.json();

    return data.data;
};

async function Category({ activeId }) {

    const categories = await category();



    return (
        <div className=" space-y-2">
            {
                categories.news_category.map((category, index) => <p key={index} className={`${activeId === category.category_id ? "bg-gray-200" : ""} text-center px-4 py-2 border border-purple-500 rounded cursor-pointer `}>
                    <Link className="block" href={`/category/${category.category_id}`}>
                        {category.category_name}
                    </Link>
                </p>)
            }
        </div>
    )
}

export default Category
