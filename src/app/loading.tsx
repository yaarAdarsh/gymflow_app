import Loader from "@/components/ui/Loader";
export default function Loading() {
  return (
    <Loader
      show={true}
      message={"Loading page…"}
      img="/gymflow-loader.svg"
      alt="GymFlow"
    />
  );
}
