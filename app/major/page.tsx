import MenuMajors from "@/components/MenuMajors";
import { Itim, Bungee } from "next/font/google";

const itim = Itim({
  subsets: ["thai"],
  weight: [ "400"],
});

const bungee = Bungee({
  subsets: ["latin"],
  weight: [ "400"],
});


export default function Page() {
  return (
    <>
      <h1 className={`${itim.className} text-center pt-6`}>สาขาวิชาต่าง ๆ</h1>
      {/* ---------------------------------- */}
      <MenuMajors />
      {/* ---------------------------------- */}
      <hr />
      <p className={`${bungee.className} text-center p-4`}>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus
        ullam consectetur nemo voluptatem quasi laudantium accusamus autem
        tenetur non asperiores.
      </p>
    </>
  );
}
