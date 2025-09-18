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
import { services } from "../../../../services";
import { Button } from "@heroui/button";
import { addToast } from "@heroui/toast";
import { Download, RotateCcw } from "lucide-react";
import ModalPopup from "../../../../components/modal";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(false);
  const [modalOpen, setModalOpen] = useState(false); // modal state
  const navigate = useNavigate();

  const fetchCustomers = async (page = 1, search = "") => {
    setLoading(true);
    try {
      const response = await services.customer.list.call(
        currentPage,
        searchTerm
      );
      setCustomers(response.data.results);
      setTotalCount(response.data.count);
    } catch (error) {
      setError(true);
      console.error("Error fetching customers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchTerm.length === 0 || searchTerm.length >= 3) {
      fetchCustomers(currentPage, searchTerm);
    }
  }, [currentPage, searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };
  const handleReset = () => {
    setSearchTerm("");
    setCurrentPage(1);
    fetchCustomers(1, "");
  };
  const exportFile = async () => {
    try {
      setLoading(true);
      const response = await services.customer.list.call(
        currentPage,
        searchTerm,
        1 // is_export = 1
      );
      setModalOpen(true);
    } catch (error) {
      console.error("Error exporting file:", error);
      addToast({
        title: "Error",
        description: "Error exporting file",
        color: "danger", // or "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(totalCount / 10); // Assuming 10 items per page

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">Customer List</h1>
            <span className="text-default-400 text-sm">
              Total {totalCount || 0} License
            </span>
          </div>
          <div className="flex items-center gap-2 w-full max-w-sm">
            <Button
              color="primary"
              size="sm"
              className="text-sm h-9 p-5 flex items-center gap-2"
              onClick={exportFile}
            >
              <Download className="w-4 h-4 shrink-0 text-white" />
              <span>Export</span>
            </Button>
            {/* ✅ Pass state to Modal */}
            <ModalPopup
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
            />
            <Input
              type="text"
              placeholder="Search Customers (min 3 characters)"
              value={searchTerm}
              onChange={handleSearch}
              className="w-full"
            />
            {searchTerm && (
              <Button color="primary" size="sm" onClick={handleReset}>
                <RotateCcw className="w-4 h-4 shrink-0 text-white" />
                <span> Reset</span>
              </Button>
            )}
          </div>
        </CardHeader>
        <CardBody>
          {loading ? (
            <Table aria-label="Customer Table">
              <TableBody emptyContent={"Loading...."}></TableBody>
            </Table>
          ) : error ? (
            <Table aria-label="Customer Table">
              <TableBody emptyContent={" Failed to fetch data"}></TableBody>
            </Table>
          ) : customers.length === 0 ? (
            <Table aria-label="Customer Table">
              <TableBody emptyContent={"No Data Found"}></TableBody>
            </Table>
          ) : (
            <>
              <Table aria-label="Customer Table">
                <TableHeader className="text-base text-black text-bold">
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Customer Name
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Customer Email
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Phone
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Free Key
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Monthly Key
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    One Time Key
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Register At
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
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {customer.profile_image ? (
                              <img
                                src={customer.profile_image}
                                alt={customer.name}
                                className="w-8 h-8 rounded-full"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold text-white">
                                {firstLetter}
                              </div>
                            )}
                            {customer.name}
                          </div>
                        </TableCell>
                        <TableCell>{customer.email}</TableCell>
                        <TableCell>{customer.phone_number || "N/A"}</TableCell>
                        <TableCell>
                          {customer.free_license_keys || "0"}
                        </TableCell>
                        <TableCell>{customer.monthly_keys || "0"}</TableCell>
                        <TableCell>{customer.one_time_keys || "0"}</TableCell>
                        <TableCell>
                          {new Date(
                            customer.registered_at
                          ).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            color="primary"
                            size="sm"
                            className="text-sm h-9 p-2  flex items-center gap-2"
                            onClick={() =>
                              navigate(
                                `/customer-list/key-list?id=${customer.id}`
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

export default Dashboard;
