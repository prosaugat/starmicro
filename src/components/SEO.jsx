import { Title, Meta } from "react-head";

const SEO = ({ title, description }) => (
  <>
    <Title>{title ? `${title} | Star Micro Insurance` : "Star Micro Insurance Company Ltd."}</Title>
    <Meta name="description" content={description || "Reliable non-life micro-insurance services in Nepal"} />
    <Meta name="keywords" content="Insurance, star, Microinsurance, Non-life, Claim, Star Micro Insurance" />
    <Meta property="og:title" content={title || "Star Micro Insurance"} />
    <Meta property="og:description" content={description || "Providing affordable and reliable insurance services."} />
    <Meta property="og:type" content="website" />
  </>
);

export default SEO;
