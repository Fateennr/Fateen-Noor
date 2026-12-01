import { redirect } from "next/navigation";

export default function App() {

  redirect("/me");
  return (
    <>
      Hover to /me kindly
      {/* <BackgroundEffect />
      <main style={{ color: "white" }}>Your content</main> */}
    </>
  );
}