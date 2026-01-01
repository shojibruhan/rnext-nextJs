import { notFound } from "next/navigation";

const ReviewPage = ({ params }) => {
  const { id, reviewId } = params;

  if (reviewId > 5) {
    notFound();
  }
  return (
    <div>
      <h1>
        Product id: {id} & Review Id: {reviewId}
      </h1>
    </div>
  );
};

export default ReviewPage;
