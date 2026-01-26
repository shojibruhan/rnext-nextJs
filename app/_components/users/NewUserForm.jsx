import { addUser } from "@/action/user";
import Button from "../Button";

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
        <Button />
      </div>
    </form>
  );
};

export default NewUserForm;
