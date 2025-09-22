
import { Button } from '@/components/ui/button';
import { FaBoxes, FaHistory ,FaCloudDownloadAlt, FaTruck, FaHospitalUser} from "react-icons/fa";
import { MdSpaceDashboard, MdCategory, MdOutlineSecurity } from "react-icons/md";
import { AiFillInteraction } from "react-icons/ai";
import { HiClipboardDocumentList } from "react-icons/hi2";
import { TbPresentationAnalyticsFilled } from "react-icons/tb";
import { IoMdAddCircle, IoMdSettings } from "react-icons/io";
import { IoNotifications } from "react-icons/io5";
import { RiLogoutBoxRLine } from "react-icons/ri";



import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className=" flex justify-between flex-col w-64 bg-white border-r border-blue-200 h-screen sticky top-0 rounded-md ">
      <nav className="p-4 space-y-2">
        <div className="space-y-1">
          <NavLink to="/" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md border-gray-200'
                : 'block w-full justify-start text-gray-600'
            }>
            <Button variant="ghost" className="w-full justify-start">
              <MdSpaceDashboard className="w-4 h-4 mr-3" />
              Dashboard
            </Button>
          </NavLink>
          <NavLink
            to="/stock-management"
            className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }
          >
            <Button variant="ghost" className="w-full justify-start">
              <FaBoxes className="w-4 h-4 mr-3" />
              Stock Management
            </Button>
          </NavLink>
          <NavLink to="/add-product" 
          className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
            <Button variant="ghost" className="w-full justify-start">
              <IoMdAddCircle className="w-4 h-4 mr-3" />
              Add Product
            </Button>
          </NavLink>
          <NavLink to="/history-logs" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
            <Button variant="ghost" className="w-full justify-start">
              <FaHistory className="w-4 h-4 mr-3" />
              History & Logs
            </Button>
          </NavLink>
           <NavLink to="/activity-history" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
            <Button variant="ghost" className="w-full justify-start">
              <AiFillInteraction className="w-4 h-4 mr-3" />
              Activity
            </Button>
          </NavLink>
        </div>

        <div className="pt-4">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">ANALYTICS</p>
          <div className="space-y-1">
            <NavLink to="/reports" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
              <Button variant="ghost" className="w-full justify-start">
                <HiClipboardDocumentList className="w-4 h-4 mr-3" />
                Reports
              </Button>
            </NavLink>
            <Button variant="ghost" className="w-full justify-start text-gray-600">
              <TbPresentationAnalyticsFilled className="w-4 h-4 mr-3" />
              Analytics
            </Button>
          </div>
        </div>

        <div className="pt-4">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">MANAGEMENT</p>
          <div className="space-y-1">
            <NavLink to="/supplier-management" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
              <Button variant="ghost" className="w-full justify-start">
                <FaTruck className="w-4 h-4 mr-3" />
                Suppliers
              </Button>
            </NavLink>
            <NavLink to="/categories-management" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
              <Button variant="ghost" className="w-full justify-start">
                <MdCategory className="w-4 h-4 mr-3" />
                Categories
              </Button>
            </NavLink>
            <NavLink to="/user-management" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
            <Button variant="ghost" className="w-full justify-start">
              <FaHospitalUser className="w-4 h-4 mr-3" />
              User Management
            </Button>
            </NavLink>
          </div>
        </div>

        <div className="pt-4">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">SETTINGS</p>
          <div className="space-y-1">
            <NavLink to="/notifications" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
              <Button variant="ghost" className="w-full justify-start">
                <IoNotifications className="w-4 h-4 mr-3" />
                Notifications
              </Button>
            </NavLink>
            <NavLink to="/security" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
              <Button variant="ghost" className="w-full justify-start">
                <MdOutlineSecurity className="w-4 h-4 mr-3" />
                Security
              </Button>
            </NavLink>
            <NavLink to="/settings" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md '
                : 'block w-full justify-start text-gray-600 '
            }>
              <Button variant="ghost" className="w-full justify-start">
                <IoMdSettings className="w-4 h-4 mr-3" />
                Preferences
              </Button>
            </NavLink>
          </div>
        </div>
      </nav>
      <div>
        <hr className="border-t border-gray-200 my-4" />
        <NavLink to="/login" className={({ isActive }) =>
              isActive
                ? 'block w-full justify-start text-white bg-blue-500 rounded-md'
                : 'block w-full justify-start text-gray-600'
            }>
          <Button variant="ghost" className="w-full justify-start">
            <RiLogoutBoxRLine className="w-4 h-4 m-3" />
            Logout
          </Button>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;