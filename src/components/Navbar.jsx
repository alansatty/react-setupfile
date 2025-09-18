import { Button } from "@heroui/button";
import { Avatar } from "@heroui/avatar";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSection,
} from "@heroui/dropdown";
import { useAuth } from "../provider/Userloginprovider";

export default function Navbar() {
  const { logOut, userDetails } = useAuth();
  const handleLogout = () => {
    logOut();
  };
  const getInitials = (firstName, lastName) => {
    if (!firstName && !lastName) return "";
    if (firstName && !lastName) return firstName[0].toUpperCase();
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  return (
    <nav className="bg-background border-b border-gray-300 px-4 py-3 flex items-center justify-between">
    {/* Left side - Logo */}
    <div className="flex items-center gap-4">
      <img src="/src/assets/logo.svg" alt="Logo" className="h-8 md:h-10" />
    </div>
  
    {/* Right side - User Profile */}
    <div className="flex items-center gap-3">
      <Dropdown placement="bottom-end">
        <DropdownTrigger>
          {/* ✅ Avatar + Name + Email together, clickable */}
          <div className="flex items-center gap-2 cursor-pointer">
          <Avatar
                name={getInitials(userDetails?.first_name, userDetails?.last_name)}
                className="bg-primary text-black text-base"
              />
            <div className="flex flex-col items-start">
              <span className="text-sm font-medium">  {userDetails?.first_name} {userDetails?.last_name}</span>
              <span className="text-xs text-default-500">  {userDetails?.email}</span>
            </div>
          </div>
        </DropdownTrigger>
  
        {/* Dropdown Menu */}
        <DropdownMenu aria-label="User menu actions" variant="flat" className="w-56">
          {/* <DropdownItem key="settings" textValue="Settings">
            <span className="text-sm font-medium">Settings</span>
          </DropdownItem>
  
          <DropdownItem key="support" textValue="Support">
            <span className="text-sm font-medium">Support</span>
          </DropdownItem> */}
  
          <DropdownItem
            key="logout"
            color="danger"
            onClick={handleLogout}
            textValue="Log out"
          >
            <span className="text-sm font-medium">Log out</span>
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </div>
  </nav>
  
  
  );
}
