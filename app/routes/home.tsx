import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { useState } from "react";
import { useAppSelector } from "~/hooks";
import { NavLink } from "react-router";
import Medicines from "./medicines";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const user = useAppSelector((state) => state.user);
  console.log("Home component rendered, user state:", user);
  if (!user || !user.id) {
    console.log("User not logged in (id is null/falsy), showing PreLogin");
    return <PreLogin />
  }
  console.log("User logged in, showing post-login UI");
  return (
    <div>
      Current medicines count
    </div>
  );
}

function PreLogin() {
  return (
    <>
    <div className="mb-8 text-center text-lg font-medium">
      Welcome to Medicines Dashboard. If you have an account, please click on Login. If you do not have an account, please click on Sign Up.
    </div>
    <div id="pre-login-buttons" className="flex flex-column grid-items-2 gap-4 justify-center align-center">
      <nav>
        <NavLink className={({isActive}) => `${getClassName(isActive)} bg-green-100/50 dark:bg-green-900/20`} to="/login">
          Login
        </NavLink>
        <NavLink className={({isActive}) => `${getClassName(isActive)} bg-blue-100/50 dark:bg-blue-900/20`} to="/signup">
          Sign UP
        </NavLink>
      </nav>
      
    </div>
    </>  )
}

function getClassName(isActive: boolean): string {
  return `px-4 py-3 border-b border-gray-200 dark:border-gray-700 
                        transition-colors duration-200
                        flex items-center gap-4 rounded-md 
                        ${isActive 
                            ? 'bg-blue-50 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-bold' 
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`
}
