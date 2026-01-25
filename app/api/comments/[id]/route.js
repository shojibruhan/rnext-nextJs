import comments from "@/app/data/comments";
import { redirect } from "next/navigation";

export async function GET(request, { params: { id } }) {
  const comment = comments.find((cmnt) => cmnt.id === parseInt(id));
  if (parseInt(id) > comments.length) {
    redirect("/api/comments");
  }

  return Response.json(comment);
}

export async function PATCH(req, { params: { id } }) {
  const comment = await req.json();

  const commentIndex = comments.findIndex((cmnt) => cmnt.id === parseInt(id));
  comments[commentIndex].text = comment.text;

  return Response.json(comments[commentIndex]);
}

export async function DELETE(req, { params: { id } }) {
  const commentIndex = comments.findIndex((comnt) => comnt.id === parseInt(id));

  const deletedComment = comments[commentIndex];

  comments.splice(commentIndex, 1);
  return Response.json(deletedComment);
}
