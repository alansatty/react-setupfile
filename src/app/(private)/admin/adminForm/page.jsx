import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { services } from "../../../../services";
import { addToast } from "@heroui/toast";
import { Eye, EyeOff } from "lucide-react";
import PageBreadcrumbs from "../../../../components/Breadcrumbs";


export default function AdminForm({mode}) {
  
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👁️ toggle
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: (payload) => services.admin.admincreate.call(payload),
    onSuccess: (res) => {
      addToast({
        title: "Success",
        description: "Login Successful 🎉",
        color: "success",  // 🔹 green styled toast
      });  
      setIsLoading(false);
          navigate("/admin-list");
            },
    onError: (error) => {
    console.log(error)
    addToast({
      title: "Error",
      description: error.response.data.msg,
      color: "danger", // or "error"
    });
    setIsLoading(false);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 5) {
      setError("Password must be at least 5 characters long");
      return;
    }
    setError(""); // reset error
    setIsLoading(true);
    const payload = {
      first_name: firstName,
      last_name: lastName,
      email_id: emailId,
      phone_number: phoneNumber,
      password: password,
    };
    loginMutation.mutate(payload);

  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-start p-6">
      <PageBreadcrumbs />
      <div>
        <h1 className="text-2xl font-semibold">Create Admin</h1>
      </div>
      <form
        onSubmit={handleSubmit}
        className="space-y-6 pt-5 w-5/6">
        {/* 🔹 Row 1: First + Last Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label
              htmlFor="firstName"
              className="text-sm font-medium text-foreground"
            >
              First Name
            </label>
            <Input
              id="firstName"
              type="text"
              placeholder="Enter your first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="lastName"
              className="text-sm font-medium text-foreground"
            >
              Last Name
            </label>
            <Input
              id="lastName"
              type="text"
              placeholder="Enter your last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
        </div>

        {/* 🔹 Email */}
        <div className="space-y-2">
          <label
            htmlFor="emailId"
            className="text-sm font-medium text-foreground"
          >
            Email
          </label>
          <Input
            id="emailId"
            type="email"
            placeholder="Enter your email"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            required
          />
        </div>

        {/* 🔹 Phone Number */}
        <div className="space-y-2">
          <label
            htmlFor="phoneNumber"
            className="text-sm font-medium text-foreground"
          >
            Phone Number
          </label>
          <Input
            id="phoneNumber"
            type="tel"
            placeholder="Enter your phone number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
        </div>

        {/* 🔹 Password */}
        <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            minLength={5}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full"
          />
          <button
            type="button"
            className="absolute right-2 top-2 text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>


        {/* 🔹 Submit */}
        <Button
          type="submit"
          className="w-24 text-base font-medium bg-primary hover:bg-primary/90 text-primary-foreground"
          disabled={isLoading}
        >
          {isLoading ? "SAVEING..." : "SAVE"}
        </Button>
      </form>
    </div>
  );
}
