import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Link } from "@heroui/link";
import { useState } from "react";
import { useAuth } from "../../../../provider/Userloginprovider";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { services } from "../../../../services";
import { addToast } from '@heroui/toast';


export default function LoginPage() {
  const auth = useAuth();
  const queryClient = useQueryClient()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: (payload) => services.auth.login.call(payload),
    onSuccess: (res) => {
      auth.login(res)
      addToast({
        title: "Success",
        description: "Login Successful 🎉",
        color: "success",  // 🔹 green styled toast
      });  
          navigate("/customer-list");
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
  const handleSubmit =  (e) => {
    e.preventDefault();
    setIsLoading(true);
      const payload = {
        email_id: email,
        password: password,
      };
      loginMutation.mutate(payload);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      {/* Logo Centered */}
      <img
        src="/src/assets/logo.svg"
        alt="Logo"
        className="h-10 md:h-12 mb-6"
      />

      {/* Card Centered */}
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1  items-center justify-center font-bold  text-3xl">
          Login
        </CardHeader>
        <CardBody className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm  font-medium text-foreground"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full "
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground"
              >
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <input
                  id="remember"
                  type="checkbox"
                  className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring"
                />
                <label
                  htmlFor="remember"
                  className="text-sm text-muted-foreground"
                >
                  Remember me
                </label>
              </div>

              <Link
                href="/forgot-password"
                className="text-sm text-primary  transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full text-base text-black font-medium rounded-none bg-primary hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading ? "LOGIN..." : "LOGIN"}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
