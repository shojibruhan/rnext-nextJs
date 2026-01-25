export default function DashboardLayout({
  assignment,
  notification,
  quiz,
  children,
}) {
  return (
    <>
      {children}
      <div className="grid gap-6 grid-cols-2 grid-rows-2 p-8">
        {assignment}
        {notification}
        {quiz}
      </div>
    </>
  );
}
