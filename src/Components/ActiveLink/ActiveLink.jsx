/* eslint-disable react/prop-types */
import { Link, useLocation } from "react-router-dom";

const ActiveLink = ({ to, label, icon: Icon, className }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  const activeClass = isActive
    ? `bg-slate-200 dark:bg-[#1C2E45] "dark:bg-[#1C2E45] dark:text-blue" : "bg-slate-300 text-blue"}`
    : "";

  return (
    <Link
      to={to}
      className={`flex justify-start items-center gap-2 px-5 py-2 mb-1 text-base text-primary hover:bg-slate-200 dark:hover:bg-[#1C2E45] dark:hover:text-blue dark:text-neutral-100 ${className} ${activeClass}`}
    >
      {Icon && <Icon />}
      {label}
    </Link>
  );
};

export default ActiveLink;
