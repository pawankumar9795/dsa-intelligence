import { useState } from "react";

import {
  LayoutDashboard,
  UserRound,
  Lightbulb,
  ChartNoAxesCombined,
  Settings
} from "lucide-react";

function Sidebar() {

  // Track which menu item is currently active
  const [activeItem, setActiveItem] = useState("Dashboard");

  // Menu items with their respective icons
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard
    },
    {
      name: "My Profile",
      icon: UserRound
    },
    {
      name: "Problem Recommendations",
      icon: Lightbulb
    },
    {
      name: "Performance Analytics",
      icon: ChartNoAxesCombined
    },
    {
      name: "Settings",
      icon: Settings
    }
  ];

  return (
    <aside className="sidebar">

      <h3>MENU</h3>

      <ul>
        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <li
              key={item.name}
              className={
                activeItem === item.name ? "active" : ""
              }
              onClick={() => setActiveItem(item.name)}
            >
              <Icon size={19} />

              <span>{item.name}</span>

            </li>
          );
        })}
      </ul>

    </aside>
  );
}

export default Sidebar;
