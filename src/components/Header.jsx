// Icons
import { LuNotebookPen } from "react-icons/lu";

export const Header = () => {
  return (
    <>
      <div>
        <h1 className="text-white text-4xl text-center pt-16 font-medium tracking-[2px]">
          Notes App <LuNotebookPen className="inline-block ml-2 mb-1" />
        </h1>
      </div>
    </>
  );
};
