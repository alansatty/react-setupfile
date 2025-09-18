import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { services } from "../../../../services";
import PageBreadcrumbs from "../../../../components/Breadcrumbs";
import { Card, CardHeader, CardBody } from "@heroui/card";
import {  Calendar, CheckCircle, Clock, FileText, Hash, Mail, MapPin, Package, Phone, Receipt } from "lucide-react";
import { Button } from "@heroui/button";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/breadcrumbs";
import { Link } from "react-router-dom";



const LicenseDetails = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [plan, setPlan] = useState(null);
  const [billing, setBilling] = useState(null);

  // 👇 Extract id from query params
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get("id");
  const licenseid = queryParams.get("license");
  const fetchLicenseDetails = async () => {
    setLoading(true);
    try {
      const response = await services.licensedetails.licensedetails.call(id);
  
      if (!response?.data) {
        throw new Error("No data in response"); // force catch
      }
  
      const { subscription, plan, payment_method_details } = response.data || {};
      setSubscription(subscription || null);
      setPlan(plan || null);
      setBilling(payment_method_details?.billing_details || null);
    } catch (err) {
      console.error("Fetch License Error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    if (id) {
      fetchLicenseDetails();
    }
  }, [id]);
  const addressParts = [
    billing?.address?.line1,
    billing?.address?.line2,
    billing?.address?.city,
    billing?.address?.state,
    billing?.address?.postal_code,
    billing?.address?.country,
  ];
  const fullAddress = addressParts.filter(Boolean).join(", ");


  if (loading) {
    return <div>Loading...</div>;
  }
  
  
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="mb-4">
      <Breadcrumbs>
        <BreadcrumbItem key="home">
          <Link to="/">Home</Link>
        </BreadcrumbItem>

        <BreadcrumbItem key="customers">
          <Link to="/customer-list">Customer List</Link>
        </BreadcrumbItem>

        <BreadcrumbItem key="key-list">
        <Link to={`/customer-list/key-list?id=${licenseid}`}>License Key</Link>
        </BreadcrumbItem>

        <BreadcrumbItem key="details">
          <span className="capitalize">Details</span>
        </BreadcrumbItem>
      </Breadcrumbs>
    </div>
            
            <div className="mt-4">
                <h1 className="text-3xl font-bold text-gray-900">
                  License Details
                </h1>
                <p className="mt-2 text-gray-600 text-center">Failed to fetch license details</p>
              </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
<>

<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header Section */}
        <div className="bg-white shadow-sm ">
          <div className="bg-white shadow-sm ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="mb-4">
      <Breadcrumbs>
        <BreadcrumbItem key="home">
          <Link to="/">Home</Link>
        </BreadcrumbItem>

        <BreadcrumbItem key="customers">
        <Link to="/customer-list">Customer List</Link>
        </BreadcrumbItem>

        <BreadcrumbItem key="licenses">
        <Link to={`/customer-list/key-list?id=${licenseid}`}>License Key</Link>
        </BreadcrumbItem>

        <BreadcrumbItem key="details">
          <span className="capitalize">Details</span>
        </BreadcrumbItem>
      </Breadcrumbs>
    </div>
              <div className="mt-4">
                <h1 className="text-3xl font-bold text-gray-900">
                  License Details
                </h1>
                <p className="mt-2 text-gray-600">
                 View your subscription information
                </p>
              </div>
            </div>
          </div>

          {/* Loader */}
          {loading && (
            <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                <p className="mt-4 text-gray-600">Loading...</p>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Plan Details Card */}
              {plan && (
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl  transition-shadow duration-300">
                  <CardHeader className="bg-gradient-to-r  from-black  to-black  text-white">
                   
                      <div className="p-2 bg-white/20 rounded-lg">
                        <Package className="h-6 w-6" />
                      </div>
                     <h2 className="p-2 font-bold text-sm text-white "> Plan Details</h2>

                  </CardHeader>
                  <CardBody className="p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Plan Name</span>
                       
                        <Button
                          className="flex items-center gap-1 font-medium px-2 py-1 rounded-md bg-[#e8fcfc] text-green-800 hover:bg-green-100">
                            {plan.name}
                        </Button>

                      
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Amount</span>
                        <span className="text-2xl font-bold text-[#1BD1D8]">
                          ${(plan.amount / 100).toFixed(2)}
                        </span>
                      </div>
                      
                      {plan.interval_count && (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 font-bold">Billing Cycle</span>
                          <span className="font-medium capitalize text-black">
                            {plan.interval_count > 1
                              ? `${plan.interval_count} `
                              : ""}
                            {plan.interval}
                          </span>
                        </div>
                      )}

                      {plan.interval_count && (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 font-bold">Count</span>
                          <span className="font-medium uppercase text-black">
                            {plan.interval_count}
                          </span>
                        </div>
                      )}

                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Currency</span>
                        <span className="font-medium uppercase text-black">
                          {plan.currency}
                        </span>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              )}

              {/* Subscription Details Card */}
              {subscription && (
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="bg-gradient-to-r from-black  to-black text-white">
                   
                      <div className="p-2 bg-white/20 rounded-lg">
                        <FileText className="h-6 w-6" />
                      </div>
                      <h2 className="p-2 font-bold text-sm text-white "> {plan.name == "Free Plan"
                        ? " Plan Status"
                        : "Subscription Status"}</h2>
                     
                  
                  </CardHeader>
                  <CardBody className="p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Status</span>
                        <Button
                          className={`flex items-center gap-1 font-medium px-2 py-1 rounded-md ${
                            subscription.status === "active"
                              ? "bg-[#e8fcfc] text-green-800 hover:bg-green-100"
                              : "bg-red-100 text-red-800 hover:bg-red-100"
                          }`}
                        >
                          <CheckCircle
                            className={`h-4 w-4 ${
                              subscription.status === "active"
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          />
                          {subscription.status}
                        </Button>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Subscription ID</span>
                        <code className="text-sm bg-gray-100 px-2 py-1 rounded text-black">
                          {subscription.id ? subscription.id : "NA"}
                        </code>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Created</span>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400 " />
                          <span className="text-black">
                            {new Date(
                              subscription.created * 1000
                            ).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      {!subscription.cancel_at_period_end ? (
                        <>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600 font-bold">
                              Current Period
                            </span>
                            <span className="text-sm text-black">
                              {new Date(
                                subscription.current_period_start * 1000
                              ).toLocaleDateString()}
                              {subscription.current_period_end && (
                                <>
                                  {" "}
                                  –{" "}
                                  {new Date(
                                    subscription.current_period_end * 1000
                                  ).toLocaleDateString()}
                                </>
                              )}
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 font-bold">Valid Until</span>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-orange-500" />
                            <span className="text-black">
                              {new Date(
                                subscription.cancel_at_period_end * 1000
                              ).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      )}

                    </div>
                  </CardBody>
                </Card>
              )}

              {/* Billing Details Card */}
              {billing && (
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="bg-gradient-to-r from-black  to-black text-white">
                  
                      <div className="p-2 bg-white/20 rounded-lg">
                        <Receipt className="h-6 w-6" />
                      </div>
                      <h2 className="p-2 font-bold text-sm text-white ">    Billing Information</h2>
                  
                  </CardHeader>
                  <CardBody className="p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Name</span>
                        <span className="font-medium text-black">
                          {billing?.name ? billing.name : "NA"}
                        </span>
                      </div>
                  
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Email</span>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <span className="text-black ">
                            {billing.email ? billing.email : "NA"}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Phone</span>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <span className="text-black">
                            {billing.phone ? billing.phone : "NA"}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-bold">Tax ID</span>
                        <div className="flex items-center gap-2">
                          <Hash className="h-4 w-4 text-gray-400" />
                          <span className="font-mono text-black">
                            {billing.tax_id ? billing.tax_id : "NA"}
                          </span>
                        </div>
                      </div>
                      {fullAddress && (
                        <div className="pt-2">
                          <div className="flex items-start gap-2">
                            <MapPin  className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                            <div>
                              <span className="text-gray-600 text-sm block ">
                                Address
                              </span>
                              <span className="text-sm leading-relaxed text-black">
                                {fullAddress}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardBody>
                </Card>
              )}
            </div>
          </div>
        </div>
      
      </div>

</>
  );
};

export default LicenseDetails;
