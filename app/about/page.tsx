import Image from "next/image";
import { Itim } from "next/font/google";

const itim = Itim({
  subsets: ["latin"],
  weight: ["400"],
});

export default function About() {
  return (
    <>
    <div>
      <h1 className="text-center text-3xl mt-10">
        สวัสดี About</h1>
      <h1 className={`text-center text-3xl mt-10 ${itim.className}`}>
        ยินดีต้อนรับสู่หน้าข้อมูลเกี่ยวกับเรา</h1>
      <hr className="my-5"/>
      <p className="text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad cupiditate perferendis odio praesentium quod unde! Sit illum eum dolor officiis nisi? Fugiat a assumenda exercitationem nulla consequatur necessitatibus, molestias autem debitis aut aspernatur eaque facere tenetur praesentium incidunt, accusamus dignissimos! Officiis, natus veritatis? Culpa sit pariatur repellendus, aliquam voluptas quae.</p>
    </div>
    </>
  );
}
