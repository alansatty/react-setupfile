import { useState, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
} from "@heroui/table";
import { useNavigate } from "react-router-dom";
import { Pagination } from "@heroui/pagination";
import { Input } from "@heroui/input";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { services } from "../../../../services";
import { Button } from "@heroui/button";
import { addToast } from "@heroui/toast";
import { Plus, RotateCcw } from "lucide-react";
import ModalPopup from "../../../../components/modal";
import { Switch } from "@heroui/react";

const AdminList = () => {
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
      const response = await services.admin.adminlist.call(
        currentPage,
        searchTerm
      );
      setCustomers(response.data.results);
      console.log("customers", customers.length);
      setTotalCount(response.data.count);
    } catch (error) {
      setError(true);
      addToast({
        title: "Error",
        description: "Error fetching customers",
        color: "danger", // or "error"
      });
      // console.error("Error fetching customers:", error);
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

  const handleToggleStatus = async (id, isActive) => {
    const newStatus = isActive ? 1 : 0;
  
    // 🔹 UI ku immediate update
    setCustomers((prevCustomers) =>
      prevCustomers.map((cust) =>
        cust.id === id ? { ...cust, status: newStatus } : cust
      )
    );
  
    try {
      // 🔹 API call to backend
      const response = await services.admin.statusChange.call(id);
      console.log("response", response.data.msg);
      addToast({
        title: "Success",
        description: response.data.msg,
        color: "success",  // 🔹 green styled toast
      });  
  
    } catch (error) {
      addToast({
        title: "Error",
        description: "Status update failed ❌",
        color: "danger", // or "error"
      });
  
      // 🔹 Rollback state if API fails
      setCustomers((prevCustomers) =>
        prevCustomers.map((cust) =>
          cust.id === id ? { ...cust, status: cust.status === 1 ? 0 : 1 } : cust
        )
      );
    }
  };
  

  const totalPages = Math.ceil(totalCount / 10); // Assuming 10 items per page

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">Admin List</h1>
            <span className="text-default-400 text-sm">
              Total {totalCount || 0} License
            </span>
          </div>
          <div className="flex items-center gap-2 w-full max-w-sm">
            <Button
              color="primary"
              size="sm"
              className="text-sm h-9 px-4 flex items-center gap-1"
              onClick={() => navigate("/admin-list/create")}
            >
              <Plus className="w-4 h-4 shrink-0 text-white" />
              <span>Create</span>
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
         <TableBody emptyContent={"Loading...."}>
         </TableBody>
       </Table>
       ):  error ? (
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
                    Register At
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Status
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Control
                  </TableColumn>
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
                          {new Date(
                            customer.registered_at
                          ).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          {customer.status === 1 ? (
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-green-500"></span>
                              <span className="text-green-600 font-medium">
                                Active
                              </span>
                            </div>
                          ) : customer.status === 0 ? (
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-red-500"></span>
                              <span className="text-red-600 font-medium">
                                Deactive
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className="text-red-600 font-medium">
                                Deleted
                              </span>
                            </div>
                          )}
                        </TableCell>

                        <TableCell>
  {customer.status === 1 || customer.status === 0 ? (
    <Switch
      isSelected={customer.status === 1} // controlled by updated state
      onChange={(e) => handleToggleStatus(customer.id, e.target.checked)}
      size="sm"
      color="success"
    >
    </Switch>
  ) : (
    <span className="text-red-500 font-medium">Deleted</span>
  )}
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

export default AdminList;
