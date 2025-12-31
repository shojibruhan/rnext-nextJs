const GET = async () => {
  return new Response(new Date().toLocaleTimeString());
};

export { GET };
