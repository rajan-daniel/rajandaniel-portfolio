import PageHead from "../../../components/PageHead";
import Prose from "../../../components/Prose";
import { writing } from "../../../data";

export default function Note() {
  const { date, title } = writing.posts.find((post) => post.href === "/notes/a-small-trick-i-learned-during-development-of-deckden");

  return (
    <section className="page flex flex-col gap-4">
      <div className="font-mono text-[13px] text-accent">{date}</div>
      <PageHead title={title} className="pb-4" />
      <div className="box">
        <Prose
          paragraphs={[
            "While developing the MCP server, I found it important to have the **logical topology etched into my mind**: how the request path flows across the full stack.",
            "An AI assistant can't use a normal login session. DeckDen's MCP server runs on the player's own computer and lets Claude Desktop read their decks with a read-only token.",
            "To remind myself to build with the full stack in mind, I start each session briefly studying the topology over and over, so the full stack is considered in my decision-making and pull requests.",
          ]}
        />
      </div>
    </section>
  );
}
