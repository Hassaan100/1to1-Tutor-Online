"use client";
import Link from "next/link";
import { useCustomContext } from "@/context/context";
import { menuData } from "@/data";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface Props {
  menuStyle: string;
}

const HeaderMenu = ({ menuStyle }: Props) => {
  const { toggleMobileMenu } = useCustomContext();
  const pathname = usePathname();

  return (
    <nav
      className={`${menuStyle} mobile-menu d-none d-xl-block`}
      id="mobile-menu"
    >
      <div className="row align-items-center d-xl-none d-flex">
        <div className="col-xl-6 col-8">
          <div className="sidebar-logo">
            <Link href="/">
              <Image
                width={132}
                height={44}
                src="/assets/img/logo/logo-white.png"
                alt="logo-img"
              />
            </Link>
          </div>
        </div>
        <div className="col-xl-6 col-4">
          <div className="sidebar-close-wrapper text-end">
            <button
              className="sidebar-close side-info-close"
              onClick={toggleMobileMenu}
            >
              <i className="fal fa-times"></i>
            </button>
          </div>
        </div>
      </div>
      <ul>
        {menuData.map((menu) => (
          <li key={menu.key}>
            <Link
              href={menu.link}
              className={`main-nav relative group ${
                pathname === menu.link ? "text-blue-600" : "text-gray-700"
              }`}
            >
              <span
                className={`relative inline-block transition-colors duration-200
        after:content-[''] after:absolute after:left-0 after:-bottom-1
        after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300
        ${
          pathname === menu.link
            ? "after:w-full text-blue-600"
            : "after:w-0 group-hover:after:w-full group-hover:text-blue-600"
        }`}
              >
                {menu.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default HeaderMenu;
