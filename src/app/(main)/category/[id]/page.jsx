import HomeNews from "@/components/home-news-section/HomeNews"
import LoginSection from "@/components/login/LoginSection"
import Category from "@/components/shared/Category"


async function HomeNewsesByCategory(props) {
    const params = await props.params
    const id = params.id
    console.log(id, "rakib")
    return (
        <div className="grid grid-cols-12 gap-10  container mx-auto">
            <div className="sticky col-span-3">
                <h3 className="text-xl font-semibold mb-5 ">All Category</h3>
                <Category activeId={id}></Category>
            </div>
            <div className="col-span-6">
                <h3 className="text-xl font-semibold ">Dragon News Home</h3>
                <HomeNews id={id}></HomeNews>
            </div>
            <div className="sticky col-span-3">
                <h3 className="text-xl font-semibold ">Login With</h3>
                <LoginSection></LoginSection>
            </div>
        </div>
    )
}

export default HomeNewsesByCategory
