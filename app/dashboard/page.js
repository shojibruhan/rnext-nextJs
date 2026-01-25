import Button from "../components/Button";

const DashboardPage = () => {
  return (
    <div className="mx-24 my-5">
      <h1>This is Dashboard Page!</h1>
      <div className="flex justify-end  mt-5">
        <Button path={"/about"}>Go To about</Button>
      </div>
    </div>
  );
};

export default DashboardPage;
