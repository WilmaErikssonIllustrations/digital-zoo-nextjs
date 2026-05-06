"use client";
import "../globals.css";

import Link from "next/link";

export const Header = () => {
  return (
    <>
      <header className="bg-teal-950 flex flex-row items-center justify-center">
        <div className="m-7">
          <h1 className="text-2xl tracking-widest text-white uppercase">
            DjurParken
          </h1>
        </div>
        <nav className="text-white m-7">
          <ul className="flex justify-end gap-10">
            <li>
              <Link
                className="bg-teal-900 p-3 transition-all duration-300 ease-in-out hover:bg-teal-800"
                href={"/"}
              >
                Hem
              </Link>
            </li>
            <li>
              <Link
                className="bg-teal-900 p-3 transition-all duration-300 ease-in-out hover:bg-teal-800"
                href={"/DinaDjur"}
              >
                Djur
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};
