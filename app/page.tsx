import Image from "next/image";
import img1 from "@/assets/images/img1.png";
import img2 from "@/assets/images/img2.png";
import img3 from "@/assets/images/img3.png";
// ใช้ @ ได้ เหมือนกัน ./../assets/img3.png
export default function Home() {
  return (
    <>
    <div>
      <h1 className="text-center text-3xl mt-10">Welcome to IOT SAU 2026</h1>
      <hr className="my-5"/>
      <p className="text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad cupiditate perferendis odio praesentium quod unde! Sit illum eum dolor officiis nisi? Fugiat a assumenda exercitationem nulla consequatur necessitatibus, molestias autem debitis aut aspernatur eaque facere tenetur praesentium incidunt, accusamus dignissimos! Officiis, natus veritatis? Culpa sit pariatur repellendus, aliquam voluptas quae.
      </p>
      <Image src="/img4.png" alt="WOW" width={150} height={150} className="inline"/>
      <Image src="/img5.png" alt="WEE" width={150} height={150} className="inline"/>

      <Image src={img1} alt="MINT" width={150} height={150} className="inline"/>
      <Image src={img2} alt="MIN" width={150} height={150} className="inline"/>
      <Image src={img3} alt="MOU" width={150} height={150} className="inline"/>
    </div>
    </>
  );
}