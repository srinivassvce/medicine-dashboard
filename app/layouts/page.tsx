import { Outlet } from "react-router";

import "../page.css";
import { useAppSelector } from "~/hooks";
import Navigation from "./navigation";
export function Page() {
    const user = useAppSelector((state) => state.user);
    console.log("Page layout rendered, user state:", user);
    return (
    <div id="whole-page" className="page-container min-h-screen">
        <div id="header" className="header-container flex-column flex-items-3 justify-between align-center">
            <div id="logo"><h1> Medicines Dashboard </h1></div>
            <div id="title">Manage Your Medicines Effectively</div>
            <div id="user-info">
                <div id="user-name">{user.name}</div>
                <div id="user-menu"></div>
            </div>
        </div>
        <div id="main-content" className="flex flex-1">
            <Navigation />
            <div id="content-area" className="content-area flex-1 p-4 text-center">
                <Outlet />
            </div>
        </div>
        <div id="footer" className="footer-container flex justify-center align-center">
            &copy; 2025 Medicines Dashboard. All rights reserved.
        </div>
    </div>
);
}