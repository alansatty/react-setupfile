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

export default function PublicNavbar() {

  return (
      <nav className="bg-background border-b border-border px-4 py-3 flex items-center justify-between">
        {/* Left side - Menu button and Logo */}
        <div className="flex items-center gap-4">
          <Button
            variant="light"
            size="sm"
            onClick={onMenuClick}
            className="md:hidden"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </Button>
          <div className="font-semibold text-lg"><img src="/src/assets/logo.svg"></img></div>
        </div>

        {/* Right side - User Profile */}
        <div className="flex items-center gap-4">
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                src={user.avatar || "/placeholder.svg"}
                name={user.name}
                className="cursor-pointer"
              />
            </DropdownTrigger>
            <DropdownMenu
              aria-label="User menu actions"
              variant="flat"
              className="w-56"
            >
              <DropdownSection showDivider>
                <DropdownItem key="profile" className="h-14 gap-2">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="text-xs text-default-500">{user.email}</span>
                  </div>
                </DropdownItem>
              </DropdownSection>

              <DropdownItem key="settings">Settings</DropdownItem>
              <DropdownItem key="support">Support</DropdownItem>
              <DropdownItem key="logout" color="danger" onClick={handleLogout}>
                Log out
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </nav>
  );
}
