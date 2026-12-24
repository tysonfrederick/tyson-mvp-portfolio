import ThesisSection from "../ThesisSection";
import ThesisPlate from "../ThesisPlate";
import Image from "next/image";

const paragraphs = [
  "Insert the material process chapter here. This section records how the work was made.",
  "Plate figures in the reading column mark where images belong beside the paragraph that discusses them.",
] as const;

export default function MaterialProcess() {
  return (
    <ThesisSection id="material-process" title="Material Process" paragraphs={[]}>
  <p>First paragraph of Material Process...</p>

  <ThesisPlate caption="Fig. 23. Tyson Frederick, theta2, 2012...">
    <Image
      src="/theta-2.jpg"
      alt="theta2 generative Processing artwork"
      width={1920}
      height={1080}
      className="h-auto w-full rounded-md"
    />
  </ThesisPlate>

  <p>Next paragraph discussing theta2...</p>
</ThesisSection>
  );
}
