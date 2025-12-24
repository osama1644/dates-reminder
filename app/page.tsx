import CreateDate from "./_components/CreateDate";
import Dates from "./_components/Dates";
import Header from "./_components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-500 pt-10">
      <Header />
      <Dates />
      <CreateDate />
    </div>
  );
}
