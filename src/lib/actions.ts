"use server";

import { z } from "zod";

const emailSchema = z.string().email({ message: "Please enter a valid email address." });

export async function subscribeToNewsletter(
  prevState: any,
  formData: FormData
) {
  const email = formData.get("email");
  const validatedEmail = emailSchema.safeParse(email);

  if (!validatedEmail.success) {
    return {
      message: validatedEmail.error.errors[0].message,
    };
  }
  
  // Simulate saving to Firestore
  console.log("New newsletter subscriber:", validatedEmail.data);

  // In a real app, you would add the email to your database here.
  // e.g., await db.collection("newsletter").add({ email: validatedEmail.data, subscribedAt: new Date() });

  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    message: "Thank you for subscribing!",
    success: true,
  };
}
