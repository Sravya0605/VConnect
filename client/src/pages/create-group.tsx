import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, ChevronLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useAuthContext } from "@/components/AuthProvider";
import { apiRequest } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { insertGroupSchema } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// Extend the group schema with additional validation
const createGroupSchema = insertGroupSchema.extend({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  type: z.enum(["Academic", "Club", "Department", "Event"]),
  icon: z.string().min(1, "Please select an icon"),
});

type CreateGroupValues = z.infer<typeof createGroupSchema>;

const CreateGroup: React.FC = () => {
  const { user } = useAuthContext();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Redirect if not faculty or club leader
  React.useEffect(() => {
    if (user && user.role !== 'faculty' && user.role !== 'clubLeader') {
      navigate('/groups');
    }
  }, [user, navigate]);

  const form = useForm<CreateGroupValues>({
    resolver: zodResolver(createGroupSchema),
    defaultValues: {
      name: "",
      description: "",
      type: "Academic",
      icon: "users",
    },
  });

  const createGroupMutation = useMutation({
    mutationFn: async (data: CreateGroupValues) => {
      return apiRequest("/api/groups", "POST", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/groups"] });
      toast({
        title: "Success!",
        description: "Group created successfully",
      });
      navigate("/groups");
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to create group. Please try again.",
      });
    },
  });

  const onSubmit = (data: CreateGroupValues) => {
    createGroupMutation.mutate(data);
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="app-container bg-white min-h-screen flex flex-col">
      <header className="bg-primary text-white p-4 shadow-md">
        <div className="flex items-center space-x-3">
          <Link href="/groups">
            <Button variant="ghost" size="icon" className="text-white hover:text-white/90 p-0">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Create New Group</h1>
        </div>
      </header>

      <div className="content-area p-4 overflow-y-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Group Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter group name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe what this group is about"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Group Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select group type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Academic">Academic</SelectItem>
                      <SelectItem value="Club">Club</SelectItem>
                      <SelectItem value="Department">Department</SelectItem>
                      <SelectItem value="Event">Event</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="icon"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Group Icon</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an icon" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="users">Users</SelectItem>
                      <SelectItem value="laptop">Laptop</SelectItem>
                      <SelectItem value="book">Book</SelectItem>
                      <SelectItem value="calculator">Calculator</SelectItem>
                      <SelectItem value="calendar">Calendar</SelectItem>
                      <SelectItem value="music">Music</SelectItem>
                      <SelectItem value="camera">Camera</SelectItem>
                      <SelectItem value="code">Code</SelectItem>
                      <SelectItem value="graduation-cap">Graduation Cap</SelectItem>
                      <SelectItem value="flask">Science</SelectItem>
                      <SelectItem value="football">Sports</SelectItem>
                      <SelectItem value="palette">Arts</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={createGroupMutation.isPending}
            >
              {createGroupMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Group"
              )}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CreateGroup;