import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Input } from "@heroui/input";
import { Link } from "@heroui/link";
import { useState, useMemo } from "react";
import { Eye, EyeOff } from "lucide-react"; // ✅ eye icons
import { useNavigate } from 'react-router-dom';
import { useSearchParams } from "react-router-dom";
import { services } from "../../../../services";
import { useMutation } from "@tanstack/react-query";
import { addToast } from "@heroui/toast";


export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👁️ toggle
  const [showConfirm, setShowConfirm] = useState(false);   // 👁️ toggle
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const memberPlatformId = searchParams.get("member_platform_id");

  const mismatch = useMemo(
    () => confirm.length > 0 && password !== confirm,
    [password, confirm]
  );
  const canSubmit = password.length >= 5 && confirm.length >= 5 && !mismatch;

  const loginMutation = useMutation({
    mutationFn: (payload) => services.forget.resetpassword.call(payload),
    onSuccess: (res) => {
      addToast({
        title: "Success",
        description: "Password Changed Successfully 🎉",
        color: "success",  // 🔹 green styled toast
      });  
      setIsLoading(false);    
      navigate("/login")

      // queryClient.invalidateQueries([services.fieldyApi.contact.tableList.key]); q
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



  const onSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setIsLoading(true);
    const formData = new FormData();
    formData.append("password", password);
    formData.append("confirm_password",confirm);
    formData.append("member_platform_id",memberPlatformId);
    loginMutation.mutate(formData);
  };
  // setIsLoading(false);
  // console.log("confirm", confirm);
  // navigate("/login");

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <img
        src="/src/assets/logo.svg"
        alt="Logo"
        className="h-10 md:h-12 mb-6"
      />

      {/* Card */}
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 items-center justify-center font-bold text-3xl">
          Reset Password
        </CardHeader>
        <CardBody className="p-8">
          <form onSubmit={onSubmit} className="space-y-4">
            {/* New Password */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground"
              >
                New Password
              </label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"} // 👁️ toggle
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={5}
                endContent={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-500" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                }
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label
                htmlFor="confirm"
                className="text-sm font-medium text-foreground"
              >
                Confirm Password
              </label>
              <Input
                id="confirm"
                type={showConfirm ? "text" : "password"} // 👁️ toggle
                placeholder="Re-enter your new password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                minLength={5}
                endContent={
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    className="focus:outline-none"
                  >
                    {showConfirm ? (
                      <EyeOff className="h-5 w-5 text-gray-500" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                }
              />
              {mismatch && (
                <p
                  className="text-sm text-red-500"
                  role="alert"
                >
                  Passwords do not match.
                </p>
              )}
            </div>

            {/* Back to login */}
            <div className="flex items-center justify-between">
              <Link
                href="/login"
                className="text-sm text-primary transition-colors"
              >
                Back to Login
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full text-base text-black font-medium rounded-none bg-primary hover:bg-primary/90"
              disabled={isLoading || !canSubmit}
            >
              {isLoading ? "Updating..." : "Update Password"}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
