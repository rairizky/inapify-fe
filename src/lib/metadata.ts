import { Metadata } from "next";

type TMetaDataProps = {
  title: string;
};

export const setMetaData = ({ title }: TMetaDataProps): Metadata => {
  const prefix = "Inapify";

  return {
    title: `${title} | ${prefix}`,
    description: "Project made for test company needs",
  };
};
