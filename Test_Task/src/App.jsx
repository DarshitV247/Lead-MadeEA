import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import "./App.css";

const industryOptions = [
  "Marketing",
  "E-commerce",
  "Real Estate",
  "SaaS",
  "Other",
];

const formSchema = z.object({
  fullName: z.string().trim().min(1, "Full Name is required."),
  email: z
    .string()
    .trim()
    .min(1, "Email Address is required.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(1, "Phone Number is required.")
    .min(7, "Please enter a valid phone number."),
  businessName: z.string().trim().min(1, "Business Name is required."),
  industry: z.string().min(1, "Industry is required."),
  challenge: z.string().trim().min(1, "Biggest Challenge is required."),
});

const defaultValues = {
  fullName: "",
  email: "",
  phone: "",
  businessName: "",
  industry: "",
  challenge: "",
};

const WEBHOOK_URL =
  "https://n8n.srv1202847.hstgr.cloud/webhook/lead-form";
const FieldError = ({ error }) =>
  error ? <p className="field-error">{error}</p> : null;

const App = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: "onBlur",
  });

  const onSubmit = async (formData) => {
    setSubmitError("");
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Webhook failed with status ${response.status}`);
      }

      setIsSuccess(true);
      reset(defaultValues);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Submission failed. Please try again in a moment.";
      setSubmitError(message);
    }
  };

  const handleFormChange = () => {
    if (isSuccess) setIsSuccess(false);
    if (submitError) setSubmitError("");
  };

  return (
    <div className="intake-page">
      <div className="bg-orb orb-left" />
      <div className="bg-orb orb-right" />

      <div className="intake-container">
        <div className="intake-card">
          <div className="header-block">
            <h1>AI Automation Intake Form</h1>
            <p>
              Tell us about your business so we can build your automation
            </p>
          </div>

          {isSuccess && (
            <div className="status success">
              Thanks, your details were submitted successfully. We will reach
              out soon.
            </div>
          )}

          {submitError && <div className="status error">{submitError}</div>}

          <form
            onSubmit={handleSubmit(onSubmit)}
            onChange={handleFormChange}
            className="intake-form"
          >
            <div className="form-grid">
              <div className="form-field full">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="John Doe"
                  {...register("fullName")}
                />
                <FieldError error={errors.fullName?.message} />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  {...register("email")}
                />
                <FieldError error={errors.email?.message} />
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  {...register("phone")}
                />
                <FieldError error={errors.phone?.message} />
              </div>

              <div className="form-field">
                <label htmlFor="businessName">Business Name</label>
                <input
                  id="businessName"
                  type="text"
                  placeholder="Acme Inc."
                  {...register("businessName")}
                />
                <FieldError error={errors.businessName?.message} />
              </div>

              <div className="form-field">
                <label htmlFor="industry">Industry</label>
                <select id="industry" {...register("industry")}>
                  <option value="">Select industry</option>
                  {industryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <FieldError error={errors.industry?.message} />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="challenge">Biggest Challenge</label>
              <textarea
                id="challenge"
                rows={5}
                placeholder="Tell us what is slowing your team down..."
                {...register("challenge")}
              />
              <FieldError error={errors.challenge?.message} />
            </div>

            <button type="submit" disabled={isSubmitting} className="submit-btn">
              {isSubmitting ? "Submitting..." : "Submit Intake Form"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default App;
