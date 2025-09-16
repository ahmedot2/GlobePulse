"use client";

import { useEffect, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { subscribeToNewsletter } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" aria-label="Subscribe" disabled={pending}>
      {pending ? (
         <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        <ArrowRight className="h-4 w-4" />
      )}
    </Button>
  );
}

export function NewsletterForm() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(subscribeToNewsletter, {
    message: "",
    success: false,
  });

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? "Success" : "Error",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction} className="flex w-full max-w-sm items-center space-x-2">
      <Input
        type="email"
        name="email"
        placeholder="Email"
        required
        className="flex-1"
        aria-label="Email for newsletter"
      />
      <SubmitButton />
    </form>
  );
}
