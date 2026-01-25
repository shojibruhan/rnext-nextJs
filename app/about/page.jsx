import Link from "next/link";
import Button from "../components/Button";

const AboutPage = ({ path }) => {
  return (
    <div className="mx-24 my-5">
      <h1 className="text-2xl text-indigo-300">This is about us</h1>
      <nav>
        <ul>
          <li>
            <Link href="/about/#initial">Initial</Link>
          </li>
          <li>
            <Link href="/about/#details">Details</Link>
          </li>
          <li>
            <Link href="/about/#conclution">Conclution</Link>
          </li>
        </ul>
      </nav>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Qui,
        dignissimos.
      </p>
      <hr />
      <div>
        <div className="mt-10">
          <h2 className="text-xl text-indigo-200">initial</h2>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui sit
            vero at dolores enim reprehenderit minus itaque consectetur commodi
            ipsum? Ex recusandae quae suscipit nulla ea ut delectus libero esse
            impedit magnam saepe nemo voluptas earum fugit eaque enim animi
            veniam qui sed, assumenda sit itaque! Fuga aliquam porro recusandae.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
            illo non cupiditate necessitatibus id ex itaque velit sint? Est
            quisquam suscipit vel porro repellendus sequi eum commodi quasi,
            quae odit veritatis incidunt distinctio nam maiores assumenda non
            veniam sint? Magnam quas deleniti placeat officia odio nihil enim
            vitae? Molestias at quae dolore, consectetur facilis velit
            assumenda, iusto, eaque consequatur magni quas? Cum laborum velit
            tenetur quod maiores. Aliquam molestias commodi modi perferendis,
            blanditiis harum quam dolorum eius ex animi fugiat voluptatum vitae
            corrupti alias laudantium rem quisquam soluta accusantium qui
            voluptatibus nam! Natus iure nemo voluptatibus omnis vero at. Nobis.
          </p>
        </div>
        <div id="details" className="mt-10">
          <h2 className="text-xl text-indigo-200">Details</h2>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui sit
            vero at dolores enim reprehenderit minus itaque consectetur commodi
            ipsum? Ex recusandae quae suscipit nulla ea ut delectus libero esse
            impedit magnam saepe nemo voluptas earum fugit eaque enim animi
            veniam qui sed, assumenda sit itaque! Fuga aliquam porro recusandae.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
            illo non cupiditate necessitatibus id ex itaque velit sint? Est
            quisquam suscipit vel porro repellendus sequi eum commodi quasi,
            quae odit veritatis incidunt distinctio nam maiores assumenda non
            veniam sint? Magnam quas deleniti placeat officia odio nihil enim
            vitae? Molestias at quae dolore, consectetur facilis velit
            assumenda, iusto, eaque consequatur magni quas? Cum laborum velit
            tenetur quod maiores. Aliquam molestias commodi modi perferendis,
            blanditiis harum quam dolorum eius ex animi fugiat voluptatum vitae
            corrupti alias laudantium rem quisquam soluta accusantium qui
            voluptatibus nam! Natus iure nemo voluptatibus omnis vero at. Nobis.
          </p>
        </div>
        <div id="conclution" className="mt-10">
          <h2 className="text-xl text-indigo-200">Conclution</h2>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui sit
            vero at dolores enim reprehenderit minus itaque consectetur commodi
            ipsum? Ex recusandae quae suscipit nulla ea ut delectus libero esse
            impedit magnam saepe nemo voluptas earum fugit eaque enim animi
            veniam qui sed, assumenda sit itaque! Fuga aliquam porro recusandae.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
            illo non cupiditate necessitatibus id ex itaque velit sint? Est
            quisquam suscipit vel porro repellendus sequi eum commodi quasi,
            quae odit veritatis incidunt distinctio nam maiores assumenda non
            veniam sint? Magnam quas deleniti placeat officia odio nihil enim
            vitae? Molestias at quae dolore, consectetur facilis velit
            assumenda, iusto, eaque consequatur magni quas? Cum laborum velit
            tenetur quod maiores. Aliquam molestias commodi modi perferendis,
            blanditiis harum quam dolorum eius ex animi fugiat voluptatum vitae
            corrupti alias laudantium rem quisquam soluta accusantium qui
            voluptatibus nam! Natus iure nemo voluptatibus omnis vero at. Nobis.
          </p>
        </div>
      </div>
      <div className="flex justify-end  mt-5">
        <Button path={"/dashboard"}>Go To Dashboard</Button>
      </div>
    </div>
  );
};

export default AboutPage;
