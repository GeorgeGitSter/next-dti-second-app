//rfce, rfc, สร้าง component แบบ function ทั่วไป
//np สร้าง page component
// import MenuBar from "@/components/MenuBar";

export default function Page() {
  return (
    <>
       {/* <MenuBar></MenuBar> */}
      <h1 className="text-center font-bold py-2">Welcome</h1>
      <h1 className="text-center font-bold text-blue-600 py-2">Chetsada Wanaprasertsak</h1>
      <hr />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa,
        assumenda amet. Labore eveniet eos molestiae quaerat! Provident vero
        beatae autem!
      </p>
    </>
  );
}
