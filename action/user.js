"use server";

import connectMongo from "@/dbConnect/connectMongo";
import User from "@/models/User";
import wait from "@/utils/wait";
import { revalidatePath } from "next/cache";

const addUser = async (formData) => {
  const name = formData.get("name");
  const email = formData.get("email");

  const userData = {
    name,
    email,
  };
  try {
    await connectMongo();
    await wait();
    await new User(userData).save();

    // revalidate path
    revalidatePath("/");
  } catch (err) {
    console.error(err);
  }
};

const getUser = async () => {
  try {
    await connectMongo();
    const users = await User.find();
    return users;
  } catch (err) {
    console.error(err);
  }
};

export { addUser, getUser };
