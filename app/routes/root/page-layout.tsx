import {Link, useNavigate} from "react-router";
import {loginWithGoogle, logoutUser} from "~/appwrite/auth";
import {ButtonComponent} from "@syncfusion/ej2-react-buttons";

const PageLayout = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logoutUser();
        navigate('/sign-in')
    }

    return (
        <main className="auth">
            <section className="size-full glassmorphism flex-center px-6">
                <div className="sign-in-card">
                    <header className="header flex-col">
                        <Link to="/">
                            <img
                                src="/assets/icons/logo.svg"
                                alt="Logo"
                                className="size-[30px]"
                            />
                        </Link>
                        <h1 className="p-28-bold text-dark-100 pb-15">Tourvisto</h1>
                        <div className="flex flex-row gap-5 w-full">
                            <button
                                className="button-class !h-11 !w-full"
                                onClick={() => {navigate('/dashboard')}}
                            >
                                <span className="p-18-semibold text-white">Dashboard</span>
                            </button>
                            <button
                                className=" !bg-red-500 !h-11 !w-full rounded-lg"
                                onClick={handleLogout}
                            >
                                <span className="p-18-semibold text-white">Logout</span>
                            </button>
                        </div>

                    </header>
                </div>
            </section>
        </main>

    )
}
export default PageLayout