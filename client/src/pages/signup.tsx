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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { UserRole } from "@shared/schema";

const signupSchema = z.object({
  name: z.string().min(1, "Full name is required"),
  collegeId: z.string().min(1, "College ID is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.string().min(1, "Role is required"),
  department: z.string().optional(),
  contact: z.string().optional(),
  office: z.string().optional(),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const Signup: React.FC = () => {
  const { user, isLoading, error, signup, clearError } = useAuthContext();
  const [, navigate] = useLocation();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      collegeId: "",
      email: "",
      password: "",
      role: "",
      department: "",
      contact: "",
      office: "",
    },
  });

  useEffect(() => {
    if (user) {
      navigate("/announcements");
    }
  }, [user, navigate]);

  const onSubmit = async (data: SignupFormValues) => {
    await signup(data);
  };

  return (
    <div className="signup-container bg-white min-h-screen flex flex-col justify-center px-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary mb-1">Create Account</h1>
        <p className="text-gray-500">Join your educational community</p>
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your full name" {...field} onChange={(e) => {
                      clearError();
                      field.onChange(e);
                    }}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="collegeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>College ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your college ID" {...field} onChange={(e) => {
                      clearError();
                      field.onChange(e);
                    }}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your email" type="email" {...field} onChange={(e) => {
                      clearError();
                      field.onChange(e);
                    }}/>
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
                      placeholder="Create a password"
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
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>User Role</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      clearError();
                      field.onChange(value);
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={UserRole.STUDENT}>Student</SelectItem>
                      <SelectItem value={UserRole.FACULTY}>Faculty</SelectItem>
                      <SelectItem value={UserRole.CLUB_LEADER}>Club Leader</SelectItem>
                    </SelectContent>
                  </Select>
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
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing up...
                </>
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>
        </Form>
      </div>

      <div className="text-center">
        <p className="text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-primary font-medium">
            Log In
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
