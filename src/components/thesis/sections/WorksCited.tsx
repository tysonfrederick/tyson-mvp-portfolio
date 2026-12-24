import ThesisSection from "../ThesisSection";

const paragraphs = [
  "Insert the works cited entries below. One citation belongs in each list item.",
] as const;

const citations = [
  "Apple Inc., Unknown Title, unknown date, digital advertisement, 396 x 284 px,. http://soundseen.blogspot.com/2012/12/ipod.html.",
  "DeLappe, Joseph, Cardboard Gandhi, 2008-2009, monumental polygon structures, 17 ft., https://delappe.net/project/cardboard-gandhi-2008-2009/.",
  "J.M.G.C. and Pollack, Jackson, lucifer, 1974, 2013, digital image, oil on canvas, http://queenofthezeitgeist.blogspot.com/2010_04_01_archive.html.",
  "June Paik, Nam, TV Buddha, 1974, digital media, sculpture, unknown dimensions, Stedlijk, Museum, Amsterdam, http://www.panoramio.com/photo/82556114.",
] as const;

export default function WorksCited() {
  return (
    <ThesisSection
      id="works-cited"
      title="Works Cited"
      paragraphs={paragraphs}
    >
      <ul>
        {citations.map((citation, index) => (
          <li key={`citation-${index}`}>{citation}</li>
        ))}
      </ul>
    </ThesisSection>
  );
}
