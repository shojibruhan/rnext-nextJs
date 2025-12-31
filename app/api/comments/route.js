import comments from "@/app/data/comments";

const GET = async (request) => {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("query");
  if (query) {
    const filterComments = comments.filter((comment) =>
      comment.text.toLowerCase().includes(query)
    );
    return Response.json(filterComments);
  }
  return Response.json(comments);
};

const POST = async (request) => {
  const comment = await request.json();

  const newComment = {
    id: comments.length + 1,
    text: comment.text,
  };

  comments.push(newComment);

  //   return Response.json(newComment);
  return new Response(JSON.stringify(newComment), {
    headers: {
      "Content-Type": "application/json",
    },
    status: 201,
  });
};

export { GET, POST };
