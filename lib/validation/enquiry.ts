import {z} from 'zod';
export const enquirySchema=z.object({name:z.string().min(2),businessName:z.string().min(2),email:z.email(),phone:z.string().min(8),industry:z.string().optional(),websiteType:z.string().min(2),designStyle:z.string().optional(),budget:z.string().min(1),features:z.array(z.string()).default([]),requirements:z.string().min(10),source:z.string().default('website')});
export type Enquiry=z.infer<typeof enquirySchema>;
