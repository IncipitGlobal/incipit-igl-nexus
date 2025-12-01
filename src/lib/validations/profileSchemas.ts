import { z } from 'zod';

// URL validation that allows empty strings
const optionalUrl = z.string().max(255, "URL must be less than 255 characters")
  .refine(val => !val || /^https?:\/\/.+/.test(val), {
    message: "Must be a valid URL starting with http:// or https://"
  })
  .optional()
  .or(z.literal(''));

// Common field validations
const companyName = z.string()
  .trim()
  .min(1, "Company name is required")
  .max(200, "Company name must be less than 200 characters");

const taxId = z.string()
  .trim()
  .max(50, "Tax ID must be less than 50 characters")
  .optional()
  .or(z.literal(''));

const address = z.string()
  .trim()
  .max(500, "Address must be less than 500 characters")
  .optional()
  .or(z.literal(''));

const city = z.string()
  .trim()
  .max(100, "City must be less than 100 characters")
  .optional()
  .or(z.literal(''));

const country = z.string()
  .trim()
  .max(100, "Country must be less than 100 characters")
  .optional()
  .or(z.literal(''));

const description = z.string()
  .trim()
  .max(2000, "Description must be less than 2000 characters")
  .optional()
  .or(z.literal(''));

// Comma-separated list validation (for arrays)
const commaSeparatedList = z.string()
  .trim()
  .max(1000, "List must be less than 1000 characters")
  .optional()
  .or(z.literal(''));

// Factory Profile Schema
export const factoryProfileSchema = z.object({
  factory_name: z.string()
    .trim()
    .min(1, "Factory name is required")
    .max(200, "Factory name must be less than 200 characters"),
  factory_website: optionalUrl,
  production_capacity: z.string()
    .trim()
    .max(200, "Production capacity must be less than 200 characters")
    .optional()
    .or(z.literal('')),
  manufacturing_capabilities: commaSeparatedList,
  certifications: commaSeparatedList,
  tax_id: taxId,
  address: address,
  city: city,
  country: country,
});

export type FactoryProfileFormData = z.infer<typeof factoryProfileSchema>;

// Licensor Profile Schema
export const licensorProfileSchema = z.object({
  company_name: companyName,
  company_website: optionalUrl,
  company_description: description,
  portfolio_description: description,
  tax_id: taxId,
  address: address,
  city: city,
  country: country,
});

export type LicensorProfileFormData = z.infer<typeof licensorProfileSchema>;

// Licensee Profile Schema
export const licenseeProfileSchema = z.object({
  company_name: companyName,
  company_website: optionalUrl,
  business_type: z.string()
    .max(100, "Business type must be less than 100 characters")
    .optional()
    .or(z.literal('')),
  industry: z.string()
    .trim()
    .max(100, "Industry must be less than 100 characters")
    .optional()
    .or(z.literal('')),
  tax_id: taxId,
  address: address,
  city: city,
  country: country,
});

export type LicenseeProfileFormData = z.infer<typeof licenseeProfileSchema>;

// Service Provider Profile Schema
export const serviceProviderProfileSchema = z.object({
  company_name: companyName,
  company_website: optionalUrl,
  specialization: z.string()
    .trim()
    .max(200, "Specialization must be less than 200 characters")
    .optional()
    .or(z.literal('')),
  services_offered: commaSeparatedList,
  certifications: commaSeparatedList,
  tax_id: taxId,
  address: address,
  city: city,
  country: country,
});

export type ServiceProviderProfileFormData = z.infer<typeof serviceProviderProfileSchema>;

// Helper function to parse comma-separated values into array
export const parseCommaSeparated = (value: string): string[] => {
  if (!value || !value.trim()) return [];
  return value
    .split(',')
    .map(item => item.trim())
    .filter(item => item.length > 0 && item.length <= 100);
};

// Helper function to validate and get form errors
export const getValidationErrors = <T>(
  schema: z.ZodSchema<T>,
  data: unknown
): Record<string, string> => {
  const result = schema.safeParse(data);
  if (result.success) return {};
  
  const errors: Record<string, string> = {};
  result.error.errors.forEach(err => {
    const path = err.path.join('.');
    if (!errors[path]) {
      errors[path] = err.message;
    }
  });
  return errors;
};
