import { z } from 'zod';

const positiveId = z.coerce.number().int().positive();

const taskType = z.enum([
  'CONTENT_CREATION',
  'CONTENT_MODIFICATION',
  'REVIEW',
  'PUBLISH',
  'DIRECT',
]);

const taskStatus = z.enum([
  'TODO',
  'IN_PROGRESS',
  'SUBMITTED',
  'IN_REVIEW',
  'NEEDS_CHANGES',
  'COMPLETED',
  'CANCELLED',
]);

const priority = z.enum([
  'LOW',
  'MEDIUM',
  'HIGH',
  'URGENT',
]);

const date = z.coerce.date();

export const createDirectTaskSchema = z.object({
  title: z.string().trim().min(1).max(200),

  description: z
    .string()
    .trim()
    .max(5000)
    .nullable()
    .optional(),

  assignedTo: positiveId,

  priority: priority.optional(),

  plannedDeadline: date,
}).strict();

export const assignContentItemTasksSchema = z.object({
  creationAssigneeId: positiveId.optional(),

  reviewerId: positiveId.optional(),
}).strict();

export const updateTaskSchema = z.object({
  assignedTo: positiveId.optional(),

  title: z.string().trim().min(1).max(200).optional(),

  description: z
    .string()
    .trim()
    .max(5000)
    .nullable()
    .optional(),

  priority: priority.optional(),

  status: taskStatus.optional(),

  plannedDeadline: date.optional(),

  effectiveDeadline: date.nullable().optional(),
}).strict();

export const updateTaskStatusSchema = z.object({
  status: taskStatus,
}).strict();

export const taskListQuerySchema = z.object({
  assignedTo: positiveId.optional(),

  createdBy: positiveId.optional(),

  contentItemId: positiveId.optional(),

  type: taskType.optional(),

  status: taskStatus.optional(),

  priority: priority.optional(),

  myTasks: z.coerce.boolean().optional(),

  needsReview: z.coerce.boolean().optional(),

  overdue: z.coerce.boolean().optional(),
}).strict();

export const attachSubmissionSchema = z.object({
  submissionUrl: z
    .string()
    .trim()
    .url('Submission URL must be a valid URL')
    .max(2000)
    .nullable(),

  submissionNotes: z
    .string()
    .trim()
    .max(5000)
    .nullable()
    .optional(),
}).strict();

export const submitContentTaskSchema = z.object({
  submissionUrl: z
    .string()
    .trim()
    .url('Submission URL must be a valid URL')
    .max(2000),

  submissionNotes: z
    .string()
    .trim()
    .max(5000)
    .nullable()
    .optional(),
}).strict();

export const completeTaskSchema = z.object({
  workLink: z
    .string()
    .trim()
    .url('Work link must be a valid URL')
    .max(2000)
    .optional(),

  submissionUrl: z
    .string()
    .trim()
    .url('Submission URL must be a valid URL')
    .max(2000)
    .optional(),

  submissionNotes: z
    .string()
    .trim()
    .max(5000)
    .nullable()
    .optional(),
}).strict().refine(
  (data) => Boolean(data.workLink || data.submissionUrl),
  {
    message: 'Work link is required',
    path: ['workLink'],
  },
);

export const reviewTaskSchema = z.object({
  decision: z.enum(['COMPLETED', 'NEEDS_CHANGES']),

  notes: z
    .string()
    .trim()
    .max(5000)
    .nullable()
    .optional(),
}).strict();