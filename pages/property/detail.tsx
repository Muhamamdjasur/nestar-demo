import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { NextPage } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export const getStaticProps = async ({ locale }: any) => ({
  props: {
    ...(await serverSideTranslations(locale, ["common"])),
  },
});

const PropertyDetail: NextPage = () => {
  return <div>PROPERTY DETAIL</div>;
};

export default withLayoutBasic(PropertyDetail);
