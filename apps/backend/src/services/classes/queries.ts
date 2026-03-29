import db from '@/lib/db';

export async function getClasses() {
  const classes = await db.query.classes.findMany({
    with: {
      subjects: true,
      representatives: {
        with: {
          classRepresentative: true,
          coordinator: true,
        },
      },
    },
  });
  return classes;
}
