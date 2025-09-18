import { Breadcrumbs, BreadcrumbItem } from "@heroui/react";
import { useLocation, Link } from "react-router-dom";

export default function PageBreadcrumbs() {
  const location = useLocation();

  // pathname split panna
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <div className="mb-4">
      <Breadcrumbs>
        <BreadcrumbItem key="home">
          <Link to="/">Home</Link>
        </BreadcrumbItem>

        {pathnames.map((name, index) => {
          const routeTo = "/" + pathnames.slice(0, index + 1).join("/");
          const isLast = index === pathnames.length - 1;

          return (
            <BreadcrumbItem key={name}>
              {isLast ? (
                <span className="capitalize">{name.replace("-", " ")}</span>
              ) : (
                <Link to={routeTo} className="capitalize">
                  {name.replace("-", " ")}
                </Link>
              )}
            </BreadcrumbItem>
          );
        })}
      </Breadcrumbs>
    </div>
  );
}
