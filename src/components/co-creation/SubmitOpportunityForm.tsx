
import React from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SubmitOpportunityFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

type FormValues = {
  title: string;
  type: string;
  category: string;
  country: string;
  prize: string;
  organization: string;
  deadline: string;
  description: string;
  email: string;
  website?: string;
  contactPerson?: string;
};

const SubmitOpportunityForm: React.FC<SubmitOpportunityFormProps> = ({
  onSuccess,
  onCancel,
}) => {
  const form = useForm<FormValues>({
    defaultValues: {
      title: "",
      type: "",
      category: "",
      country: "",
      prize: "",
      organization: "",
      deadline: "",
      description: "",
      email: "",
      website: "",
      contactPerson: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    // In a real app, we'd submit this data to a server
    console.log("Form data:", data);
    // Simulate successful submission
    setTimeout(() => {
      onSuccess();
    }, 1000);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Opportunity Title *</FormLabel>
              <FormControl>
                <Input placeholder="Enter a clear, descriptive title" required {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Type *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} required>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="co-branding">Co-branding</SelectItem>
                    <SelectItem value="tender">Tender</SelectItem>
                    <SelectItem value="event">Event</SelectItem>
                    <SelectItem value="competition">Competition</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} required>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="art">Art & Design</SelectItem>
                    <SelectItem value="automotive">Automotive</SelectItem>
                    <SelectItem value="celebrity">Celebrities & Sports</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="gaming">Gaming</SelectItem>
                    <SelectItem value="wellness">Wellness</SelectItem>
                    <SelectItem value="tech">Tech</SelectItem>
                    <SelectItem value="music">Music</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Country *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} required>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="global">Global</SelectItem>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="au">Australia</SelectItem>
                    <SelectItem value="fr">France</SelectItem>
                    <SelectItem value="de">Germany</SelectItem>
                    <SelectItem value="it">Italy</SelectItem>
                    <SelectItem value="jp">Japan</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="prize"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Prize Range *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} required>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select prize range" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="under5k">Under 5,000 IGL</SelectItem>
                    <SelectItem value="5k-25k">5,000 - 25,000 IGL</SelectItem>
                    <SelectItem value="25k-100k">25,000 - 100,000 IGL</SelectItem>
                    <SelectItem value="over100k">Over 100,000 IGL</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="organization"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Organization Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Your company or organization" required {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="deadline"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Submission Deadline *</FormLabel>
                <FormControl>
                  <Input type="date" required {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Opportunity Description *</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Provide details about the opportunity, requirements, and benefits" 
                  className="min-h-[120px]"
                  required 
                  {...field} 
                />
              </FormControl>
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Email *</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="email@example.com" required {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://..." {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="contactPerson"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Person</FormLabel>
                <FormControl>
                  <Input placeholder="Full name" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <FormDescription>
          All fields marked with * are required. Your submission will be reviewed before being published.
        </FormDescription>

        <div className="flex gap-3 justify-end">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="bg-igl-purple hover:bg-igl-purple/90">
            Submit Opportunity
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default SubmitOpportunityForm;
