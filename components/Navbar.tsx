import Link from "next/link";

const Navbar = () => {
    return (
        <nav className=" navbar">
            <div className="navbar-logo">
                <div className=" navbar-item">
                    <Link href="/" className="text-xl font-bold">GENESIS</Link>
                </div>
            </div>

            <div className=" navbar-items">
                <div className="navbar-item">
                    <Link href="/">HOME</Link>
                </div>

                <div className="navbar-item">
                    <Link href="/works">WORKS</Link>
                </div>

                <div className="navbar-item">
                    <Link href="/contact">CONTACT</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar