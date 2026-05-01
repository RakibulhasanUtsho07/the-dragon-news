
import { redirect } from "next/navigation";

const category = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const data = await res.json();

  return data.data;
};

export default async function Home() {
  const default_category_id = "01";

  redirect(`/category/${default_category_id}`);
}
