"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: Empty form submission not allowed
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Email validation
    if (!validateEmail(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setLoading(true);
    setSuccess(false);

    const requestBody = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      phone: formData.phone || "",
    };

    console.log("📤 Sending form data:", requestBody);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      console.log("📥 Response status:", response.status);
      console.log("📥 Response ok:", response.ok);

      // Check if response is ok (status 200-299)
      if (response.ok || response.status === 200 || response.status === 201) {
        const responseData = await response.json();
        console.log("✅ Success! Response data:", responseData);
        setSuccess(true);
        // Display "Form Submitted" in the message field as per requirements
        setFormData({
          name: "",
          email: "",
          message: "Form Submitted",
          phone: "",
        });
        toast.success("Form Submitted Successfully!");
      } else {
        // Try to get error message from response
        let errorMessage = "Failed to submit form";
        let errorData = null;
        try {
          errorData = await response.json();
          console.error("❌ Error response data:", errorData);
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (e) {
          const text = await response.text();
          console.error("❌ Error response text:", text);
          errorMessage = `Server returned status ${response.status}`;
        }
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error("❌ Form submission error:", error);
      console.error("❌ Error name:", error.name);
      console.error("❌ Error message:", error.message);
      console.error("❌ Error stack:", error.stack);
      
      const errorMessage = error.message || "Failed to submit form. Please try again.";
      toast.error(errorMessage);
      
      // Log more details for debugging
      if (error.name === "TypeError" && error.message.includes("fetch")) {
        console.error("🌐 Network error - check CORS or network connection");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 xs:space-y-6 max-w-2xl mx-auto px-2 xs:px-4">
      <div className="space-y-3 xs:space-y-4">
        <div>
          <Input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full h-10 xs:h-12 px-3 xs:px-4 text-sm xs:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>
        <div>
          <Input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full h-10 xs:h-12 px-3 xs:px-4 text-sm xs:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>
        <div>
          <Input
            type="tel"
            name="phone"
            placeholder="Phone (Optional)"
            value={formData.phone}
            onChange={handleChange}
            className="w-full h-10 xs:h-12 px-3 xs:px-4 text-sm xs:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className={`w-full px-3 xs:px-4 py-2 xs:py-3 text-sm xs:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none ${
              success && formData.message === "Form Submitted" 
                ? "bg-green-50 border-green-300 text-green-700" 
                : ""
            }`}
            required
            readOnly={success && formData.message === "Form Submitted"}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-pink-500 hover:bg-pink-600 text-white font-medium py-2.5 xs:py-3 text-sm xs:text-base rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Submitting..." : "Submit"}
      </Button>
    </form>
  );
}

