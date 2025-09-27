import "./RouteLink.css";
import { NavLink,Outlet } from "react-router"
export function RouterNavLinks() {
  return (
    <div>
      <div className="header">
        <div>
          <NavLink className="logo" to="array">Logo</NavLink>
        </div>
        <div >
          <ul>
            <li><NavLink to="/array">ArrayUpdate</NavLink></li>
            <li> <NavLink to="/Dynamic_Css">Dynamic_Css</NavLink></li>
            <li><NavLink to="/Skills">Skills</NavLink></li>
            <li><NavLink to="/Programming">Programming</NavLink></li>
            <li><NavLink to="/Users">User</NavLink></li>
            <li><NavLink to="/Users/List">List</NavLink></li>
          </ul>
        </div>
      </div>
      <Outlet />
    </div>
  )
} 