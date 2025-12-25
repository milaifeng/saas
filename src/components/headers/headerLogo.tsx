import Image from "next/image";
import Link from "next/link";

const HeaderLogo = () => {
  return (
    <Link href="/">
      <div className="items-center hidden lg:flex">
        <Image src="/logo.svg" alt="Logo" width={30} height={30} />
        <p className="text-2xl text-white ml-2.5 font-semibold">Finance</p>
      </div>
    </Link>
  );
};

export default HeaderLogo;
