import { NavLink } from "react-router";
import { useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import TrafficIcon from '@mui/icons-material/Traffic';
import MedicationIcon from '@mui/icons-material/Medication';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
export default function Navigation() {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <nav className={`flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 h-200 ${
            isCollapsed ? 'w-20' : 'w-64'
        }`}>
            {/* Toggle Button */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="p-4 hover:bg-gray-100 dark:hover:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-center"
                title={isCollapsed ? "Expand" : "Collapse"}
            >
                <MenuIcon />
            </button>

            {/* Navigation Links */}
            <div className="flex flex-col flex-1">
                <NavLink 
                    to="/" 
                    className={({ isActive }) => `
                        px-4 py-3 border-b border-gray-200 dark:border-gray-700 
                        transition-colors duration-200
                        flex items-center gap-4
                        ${isActive 
                            ? 'bg-blue-50 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-bold' 
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }
                    `}
                    title="Home"
                >
                    <TrafficIcon />
                    {!isCollapsed && <span>Home</span>}
                </NavLink>

                <NavLink 
                    to="/about"
                    className={({ isActive }) => `
                        px-4 py-3 border-b border-gray-200 dark:border-gray-700
                        transition-colors duration-200
                        flex items-center gap-4
                        ${isActive 
                            ? 'bg-blue-50 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-bold' 
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }
                    `}
                    title="About"
                >
                    <MedicationIcon />
                    {!isCollapsed && <span>About</span>}
                </NavLink>

                <NavLink 
                    to="/dashboard"
                    className={({ isActive }) => `
                        px-4 py-3 border-b border-gray-200 dark:border-gray-700
                        transition-colors duration-200
                        flex items-center gap-4
                        ${isActive 
                            ? 'bg-blue-50 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-bold' 
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }
                    `}
                    title="Dashboard"
                >
                    <SpaceDashboardIcon />
                    {!isCollapsed && <span>Dashboard</span>}
                </NavLink>
            </div>
        </nav>
    )
}