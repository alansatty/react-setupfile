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
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSection,
} from "@heroui/dropdown";
import ModalPopup from "../../../../components/modal";
import { addToast } from "@heroui/toast";
import { Download, MoreVerticalIcon, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MachineModalPopup from "../../../../components/MachineModal";

const Licensekey = ({ value = "-" }) => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(false);
  const [totalItems, setTotalItems] = useState(0);
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(""); // dropdown value
  const [modalOpen, setModalOpen] = useState(false); // modal state
  const [machinemodalOpen, setMachineModalOpen] = useState(false); // Machinemodal state
  const [selectedMachine, setSelectedMachine] = useState(null);

  const navigate = useNavigate();

  const fetchCustomers = async (page = 1, search = "", plan = "") => {
    setLoading(true);
    try {
      const response = await services.licensekey.license.call(
        page, // use function argument
        search, // use function argument
        plan // use function argument
      );
      console.log("response", response.data.results);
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
  const fetchplanid = async () => {
    setLoading(true);
    try {
      const response = await services.plan.planid.call();
      // console.log("Plan response", response);
      // flatten grouped plans
      const allPlans = [
        ...(response.data.monthly_plan || []),
        ...(response.data.one_time_plan || []),
        ...(response.data.free_plan || []),
      ];

      // map only needed fields
      const formattedPlans = allPlans.map((p) => ({
        id: p.id,
        name: p.plan_name,
      }));

      setPlans(formattedPlans);
    } catch (error) {
      console.error("Error fetching plans:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchTerm.length === 0 || searchTerm.length >= 3) {
      fetchCustomers(currentPage, searchTerm, selectedPlan); // pass selectedPlan also
    }
  }, [currentPage, searchTerm, selectedPlan]);

  useEffect(() => {
    fetchplanid();
  }, []);
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };
  const handleReset = () => {
    setSearchTerm("");
    setSelectedPlan(""); // reset plan also
    setCurrentPage(1);
    fetchCustomers(1, "", ""); // reset both
  };
  const handlePlanChange = (planId) => {
    setSelectedPlan(planId);
    setCurrentPage(1);
  };

  const exportFile = async () => {
    try {
      setLoading(true);

      const response = await services.licensekey.license.call(
        currentPage,
        searchTerm,
        selectedPlan,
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
            <h1 className="text-2xl font-semibold">License Key List</h1>
            <span className="text-default-400 text-sm">
              Total {totalItems || 0} License
            </span>
          </div>
          <div className="flex items-center gap-2 w-[600px]">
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
              backdrop="transparent"
            />

            {/* 🔽 Dropdown filter */}
            <Dropdown>
              <DropdownTrigger>
                <Button
                  variant="bordered"
                  className="min-w-[150px] justify-between"
                >
                  {selectedPlan
                    ? plans.find((p) => p.id === selectedPlan)?.name
                    : "All Plans"}
                </Button>
              </DropdownTrigger>

              <DropdownMenu
                aria-label="Plan Filter"
                selectionMode="single"
                onAction={(key) => handlePlanChange(key)}
              >
                <DropdownItem key="">All Plans</DropdownItem>{" "}
                {/* Reset option */}
                {plans.map((plan) => (
                  <DropdownItem key={plan.id}>{plan.name}</DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>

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
                    Customer Name
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Customer Email
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Phone
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Plan Name
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    License Key
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black">
                    Purchased At
                  </TableColumn>
                  <TableColumn className="font-bold text-sm text-white bg-black"></TableColumn>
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
                        <TableCell>{customer.plan_name || "-"}</TableCell>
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
                        <TableCell>
                          {new Date(customer.purchased_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            color="primary"
                            size="sm"
                            className="text-sm h-9 p-2  flex items-center gap-2"
                            onClick={() =>
                              navigate(`/license-key/details?id=${customer.id}`)
                            }
                          >
                            {" "}
                            <span>Details</span>
                          </Button>
                        </TableCell>
                        <TableCell>
                          <Dropdown>
                            <DropdownTrigger>
                              <Button
                                isIconOnly
                                variant="light"
                                className="rounded-full"
                              >
                                <MoreVerticalIcon className="w-5 h-5" />
                              </Button>
                            </DropdownTrigger>
                            <DropdownMenu aria-label="Action Menu">
                              <DropdownItem
                                key="view"
                                onClick={() => {
                                  // ✅ null check panna
                                  setSelectedMachine(
                                    customer.machine_detail ?? null
                                  );
                                  setMachineModalOpen(true);
                                }}
                              >
                                <span className="text-sm">Machine Details</span>
                              </DropdownItem>
                            </DropdownMenu>
                          </Dropdown>
                          
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
              <MachineModalPopup
  isOpen={machinemodalOpen}
  machineDetail={selectedMachine}
  onClose={() => setMachineModalOpen(false)}
  disableBackdrop
/>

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

export default Licensekey;
