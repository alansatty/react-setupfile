import React from 'react'
import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Link } from "@heroui/link";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { services } from '../../../../services';
import { addToast } from '@heroui/toast';

export default function ForgetPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const loginMutation = useMutation({
    mutationFn: (payload) => services.forget.forgetpassword.call(payload),
    onSuccess: (res) => {
      addToast({
        title: "Success",
        description: "Check your email to receive a reset link 🎉",
        color: "success",  // 🔹 green styled toast
      });  
      setIsLoading(false);    
     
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
  
    const formData = new FormData();
    formData.append("email_id", email);
    formData.append("domain_url", window.location.origin);
    formData.append(
      "password_change_redirect_html_url",
      `${window.location.origin}/reset-password`
    );
  
    loginMutation.mutate(formData);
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
      Forget Password ?
      </CardHeader>
      <div className="flex justify-center">
  <p className="text-sm">Enter your email to receive a reset link</p>
</div>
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
          <div className="flex items-center justify-between">
            <Link
              href="/login"
              className="text-sm text-primary  transition-colors"
            >
            Back to Login
            </Link>
          </div>
  
          <Button
  type="submit"
  className="w-full text-base text-black font-medium rounded-none bg-primary hover:bg-primary/90"
  disabled={isLoading}
>
  {isLoading ? "Reset Password..." : "Reset Password"}
</Button>
        </form>
      </CardBody>
    </Card>
  </div>
  
  );
}
