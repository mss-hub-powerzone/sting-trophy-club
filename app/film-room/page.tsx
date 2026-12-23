import Player from "./player";
import "./film.css";

export const metadata = {
  title: "Sting Film Room | U16 vs Fever United",
  description: "Watch two clips from the Snowball Cup and bring one observation to training.",
  robots: { index: false, follow: false },
};

export default function FilmRoom() {
  return <main className="film">
    <div className="filmTop">
      <div className="filmWrap">
        <div className="filmBar">
          <a href="/"><img src="/sting-full-color.png" alt="" width="38" /> Sting Film Room</a>
          <a href="#recap">Recap ↓</a>
        </div>
        <p className="filmLabel">Snowball Cup · U16 · One half reviewed</p>
        <h1>Sting <span>2–0</span> Fever United</h1>
        <Player />
      </div>
    </div>
    <div className="filmWrap" id="recap">
      <p className="filmLabel">Match recap</p>
      <h2>Two goals, two ways to beat Fever.</h2>
      <p>At 5′ we kept chasing loose balls down the left until we scored. At 15′ we went from midfield to the net in about 10 seconds. Fever pushed us back around 20′–27′, but we kept them out.</p>
      <div className="filmNotes">
        <div>
          <h3>What Works</h3>
          <p><b>Run early.</b> At 22′ we went from our box to their byline in about nine seconds. When a teammate wins it, give them a forward option.</p>
          <p><b>Protect the goal.</b> At 25′–27′ we got numbers back. Keep tracking your runner after the first shot or block.</p>
          <p><b>Cover behind.</b> Our keeper came off the line to beat runners to the ball. Listen for the call and cover the goal.</p>
        </div>
        <div>
          <h3>Work-Ons</h3>
          <p><b>Read the passer.</b> At 19′ a ball behind us pulled our keeper out. If the passer has time to look up, call “drop” and move together.</p>
          <p><b>Keep the first pass.</b> If the counter is closed, find a teammate nearby. Then move to give them a way out.</p>
          <p><b>Win the second ball.</b> Clear wide when you can. While one player challenges, get ready for the next bounce.</p>
        </div>
      </div>
      <aside><p className="filmLabel">Bring one answer to training</p>
        <h2>At 19′, what would you call from your position, and where would you move?</h2>
        <a href="#watch">Watch again ↑</a>
      </aside>
    </div>
  </main>;
}

