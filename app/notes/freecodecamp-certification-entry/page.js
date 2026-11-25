import PageHead from "../../../components/PageHead";
import Prose from "../../../components/Prose";
import { writing } from "../../../data";

export default function Note() {
  const { date, title } = writing.posts.find((post) => post.href === "/notes/freecodecamp-certification-entry");

  return (
    <section className="page flex flex-col gap-4">
      <div className="font-mono text-[13px] text-accent">{date}</div>
      <PageHead title={title} className="pb-4" />
      <div className="box">
        <Prose
          paragraphs={[
            "These certifications taught me how to build responsive, accessible pages with HTML, CSS, Flexbox and Grid. I learned JavaScript through functions, objects, arrays, ES6 and regular expressions while working through algorithm and data structure problems. The last one covered front-end libraries like React for building interfaces.",
            "Responsive Web Design V8",
            "JavaScript Algorithms and Data Structures V8",
            "Frontend",
            "Frontend Development Libraries V8",
          ]}
        />
      </div>
    </section>
  );
}
