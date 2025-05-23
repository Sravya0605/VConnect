import React, { useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuthContext } from "@/components/AuthProvider";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";

const loginSchema = z.object({
  collegeId: z.string().min(1, "College ID is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
  const { user, isLoading, error, login, clearError } = useAuthContext();
  const [, navigate] = useLocation();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      collegeId: "",
      password: "",
    },
  });

  useEffect(() => {
    if (user) {
      navigate("/announcements");
    }
  }, [user, navigate]);

  const onSubmit = async (data: LoginFormValues) => {
    await login(data.collegeId, data.password);
  };

  return (
    <div className="login-container bg-white min-h-screen flex flex-col justify-center px-8">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-primary mb-1">VConnect</h1>
        <p className="text-gray-500">Connect with your educational community</p>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-md mb-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <FormField
              control={form.control}
              name="collegeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>College ID</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your college ID"
                      {...field}
                      onChange={(e) => {
                        clearError();
                        field.onChange(e);
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      {...field}
                      onChange={(e) => {
                        clearError();
                        field.onChange(e);
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full bg-primary text-white"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Logging in...
                </>
              ) : (
                "Log In"
              )}
            </Button>
          </form>
        </Form>
      </div>

      <div className="text-center">
        <p className="text-gray-600">
          Don't have an account?{" "}
          <a href="/signup" className="text-primary font-medium">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
