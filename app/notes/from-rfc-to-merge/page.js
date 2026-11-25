import PageHead from "../../../components/PageHead";
import Prose from "../../../components/Prose";
import { writing } from "../../../data";

export default function Note() {
  const { date, title } = writing.posts.find((post) => post.href === "/notes/from-rfc-to-merge");

  return (
    <section className="page flex flex-col gap-4">
      <div className="font-mono text-[13px] text-accent">{date}</div>
      <PageHead title={title} className="pb-4" />
      <div className="box">
        <Prose
          paragraphs={[
            "DeckDen being my most ambitious project, I have leveraged AI by using Claude to assist development of the app by structuring agents to build as a small startup team.",
            "I RFC with the agents on new features, ideas and any potential edge cases before anything gets built.",
            "I open pull requests on GitHub and need approval before anything lands.",
            "A lot of what I have done in this workflow has shown me another side of software engineering, RFCs, stand-ups, documentation hygiene and importantly asking questions.",
          ]}
        />
      </div>
    </section>
  );
}
