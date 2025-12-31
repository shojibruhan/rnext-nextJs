import comments from "@/app/data/comments";
import { redirect } from "next/navigation";

const GET = async (request, { params }) => {
  const commentId = params.id;
  const comment = comments.find(
    (comment) => comment.id === parseInt(commentId)
  );
  if (!comment) {
    redirect("/api/comments");
  }

  return Response.json(comment);
};

const PATCH = async (request, { params }) => {
  const comment = await request.json();

  const commentId = params.id;
  const commentIndex = comments.findIndex(
    (comment) => comment.id === parseInt(commentId)
  );

  comments[commentIndex].text = comment.text;
  return Response.json(comments[commentIndex]);
};

const DELETE = async (request, { params }) => {
  const commentId = params.id;
  const commentIndex = comments.findIndex(
    (comment) => comment.id === parseInt(commentId)
  );

  const deletedComment = comments[commentIndex];

  comments.splice(commentIndex, 1);

  return Response.json(deletedComment);
};

export { DELETE, GET, PATCH };
