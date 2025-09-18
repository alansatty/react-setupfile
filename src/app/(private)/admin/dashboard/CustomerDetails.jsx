import { useState, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
} from "@heroui/table";

import { Pagination } from "@heroui/pagination";
import { Input } from "@heroui/input";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { services } from "../../../../services";
import { Snippet } from "@heroui/snippet";
import { RotateCcw } from "lucide-react";
import { useLocation } from "react-router-dom";
import PageBreadcrumbs from "../../../../components/Breadcrumbs";
import { useNavigate } from "react-router-dom";

const CustomerDetails = ({ value = "-" }) => {
  const location = useLocation();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState(false);
  const [totalItems, setTotalItems] = useState(0);
  const navigate = useNavigate();

  const fetchCustomersDetails = async (page = 1, id) => {
    setLoading(true);
    try {
      const response = await services.customer.details.call(page, id);
      console.log("response", response);
      setTotalItems(response.data.count);
      setCustomers(response.data.results);
      setTotalCount(response.data.count);
    } catch (error) {
      setError(true);
      console.error("Error fetching customers:", error);
    } finally {
      setLoading(false);
    }
  };

  const queryParams = new URLSearchParams(location.search);
  const customerId = queryParams.get("id");

  useEffect(() => {
    fetchCustomersDetails(currentPage, customerId);
  }, [currentPage, customerId]);

  const totalPages = Math.ceil(totalCount / 10); // Assuming 10 items per page
  return (
    <div className="container mx-auto p-6">
      <PageBreadcrumbs />
      <Card>
        <CardHeader className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">License Key List</h1>
            <span className="text-default-400 text-sm">
              Total {totalItems || 0} License
            </span>
          </div>
        </CardHeader>
        <CardBody>
          {loading ? (
            <Table aria-label="Customer Table">
              <TableBody emptyContent={"Loading...."}></TableBody>
            </Table>
          ) : error ? (
            <Table aria-label="Customer Table">
              <TableBody emptyContent={"Failed to fetch data"}></TableBody>
            </Table>
          ) : customers.length === 0 ? (
            <Table aria-label="Customer Table">
              <TableBody emptyContent={"No Data Found"}></TableBody>
            </Table>
          ) : (
            <>
              <Table aria-label="Customer Table">
                <TableHeader className="text-base  text-bold">
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    License Key
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Plan Name
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Purchased At
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Expiry Date
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Status
                  </TableColumn>

                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Key Status
                  </TableColumn>

                  <TableColumn className="font-bold text-sm text-white bg-black"></TableColumn>
                </TableHeader>
                <TableBody>
                  {customers.map((customer) => {
                    const firstLetter = customer.name
                      ? customer.name.charAt(0).toUpperCase()
                      : "U"; // U = Unknown

                    return (
                      <TableRow key={customer.id}>
                        <TableCell>
                          {customer.license_key ? (
                            <Snippet
                              symbol=""
                              className="text-black"
                              tooltipProps={{ color: "primary" }}
                              variant="flat"
                            >
                              {customer.license_key}
                            </Snippet>
                          ) : (
                            "-"
                          )}{" "}
                        </TableCell>
                        <TableCell>{customer.plan_name || "-"}</TableCell>

                        <TableCell>
                          {new Date(customer.purchased_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                        {}
                          {customer.end_date ? new Date(customer.end_date).toLocaleDateString() : "N/A"}
                        </TableCell>
                        <TableCell>
                          {(() => {
                            const statusMap = {
                              Active: { color: "green", label: "Active" },
                              Failed: { color: "red", label: "Failed" },
                              "Free Trial": {
                                color: "blue",
                                label: "Free Trial",
                              },
                              Cancelled: { color: "red", label: "Cancelled" },
                              Expired: { color: "orange", label: "Expired" },
                              Pending: { color: "yellow", label: "Pending" },
                              Incomplete: {
                                color: "gray",
                                label: "Incomplete",
                              },
                              Unpaid: { color: "purple", label: "Unpaid" },
                            };

                            const status = statusMap[customer.status] || {
                              color: "gray",
                              label: customer.status,
                            };

                            return (
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-2 h-2 rounded-full bg-${status.color}-500`}
                                ></span>
                                <span
                                  className={`text-${status.color}-600 font-medium`}
                                >
                                  {status.label}
                                </span>
                              </div>
                            );
                          })()}
                        </TableCell>

                        <TableCell>
                          {customer.key_status === 1 ? (
                            <span className="text-green-600 font-medium">
                              Used
                            </span>
                          ) : (
                            <span className="text-red-600 font-medium">
                              Not used
                            </span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            color="primary"
                            size="sm"
                            className="text-sm h-9 p-2  flex items-center gap-2"
                            onClick={() =>
                              navigate(
                                `/customer-list/license-key/details?id=${customer.id}&license=${customerId}`
                              )
                            }
                          >
                            {" "}
                            <span>Details</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>

              {totalPages > 1 && (
                <div className="mt-4 flex justify-center">
                  <Pagination
                    total={totalPages}
                    page={currentPage}
                    onChange={setCurrentPage}
                  />
                </div>
              )}
            </>
          )}
        </CardBody>
      </Card>
    </div>
  );
};

export default CustomerDetails;
