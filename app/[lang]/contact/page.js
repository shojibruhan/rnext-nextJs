import { getDictionaries } from "../dictiionaries/dictionaries";

const ContactPage = async ({ params: { lang } }) => {
  const dict = await getDictionaries(lang);
  return (
    <div className="p-20">
      <h1 className="text-2xl">{dict.contact}</h1>
    </div>
  );
};

export default ContactPage;
