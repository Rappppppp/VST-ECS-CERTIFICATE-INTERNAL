import z from "zod";

export const verifySchema = z.object({
    company: z.string().min(1, "Business Name is required"),
    control_no: z
        .string()
        .min(1, "Control Number is required\n")
        .regex(/^[A-Z0-9]+$/, "Invalid control number format"),
});

export const CreateCertificateSchema = z
  .object({
    name: z.string().min(1, "Company name is required"),
    address: z.string().min(1, "Address is required"),
    sponsor: z.string().min(1, "Sponsor/brand is required"),

    fromDate: z.coerce.date({
      required_error: "From date is required",
      invalid_type_error: "Invalid From date",
    }),

    toDate: z.coerce.date({
      required_error: "To date is required",
      invalid_type_error: "Invalid To date",
    }),
  })
  .refine(
    (data) => data.toDate > data.fromDate,
    {
      message: "To date must be after From date",
      path: ["toDate"],
    }
  );
