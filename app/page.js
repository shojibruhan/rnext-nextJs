import NewUserForm from "./_components/users/NewUserForm";
import UserList from "./_components/users/UserList";

const page = () => {
  return (
    <div>
      <h1 className="text-gray-800">USER REGISTRATION</h1>
      <NewUserForm />
      <UserList />
    </div>
  );
};

export default page;
