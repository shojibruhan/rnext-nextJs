import { addUser } from "@/action/user";

const NewUserForm = () => {
  return (
    <form action={addUser}>
      <div>
        <input type="text" name="name" placeholder="Name" />
      </div>
      <div>
        <input type="email" name="email" placeholder="email" />
      </div>
      <div>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
};

export default NewUserForm;
