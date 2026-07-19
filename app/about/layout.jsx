import Footer from "@/components/Footer";

export const metadata = {
  title: "About | Waleed",
  description:
    "Abdullah Waleed Ahmed — Software Engineering student at NUST, GSoC contributor at BRL-CAD, building systems software and full-stack products.",
};
export default function Layout({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
