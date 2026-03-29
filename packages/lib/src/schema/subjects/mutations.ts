import z from 'zod';

export const createSubjectsSchema = z.object({
  subjects: z.array(
    z.object({
      subjectName: z.string('Enter subject name').min(1, 'Enter subject name'),
      assignedTeacherId: z.uuid('Enter teacher id the subject is assigned to'),
    }),
  ),
});

export type CreateSubjectsInput = z.infer<typeof createSubjectsSchema>;
