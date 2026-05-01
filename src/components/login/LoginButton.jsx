
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
function LoginButton() {
  return (
    <div className="space-y-3 mt-5">
      <button className="flex gap-2 w-full p-2 border border-green-500 rounded justify-center font-semibold">
        <FcGoogle className="my-auto" />
        <span>Login With Google</span>
      </button>
      <button className="flex gap-2 w-full p-2 border border-purple-600 rounded justify-center font-semibold">
        <FaGithub className="my-auto" />
        <span>Login with Github</span>
      </button>
    </div>
  )
}

export default LoginButton
