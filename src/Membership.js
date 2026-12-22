import { Action, socials } from "./ui";
import { recruitmentOpen } from "./Upcoming";

function MixerPrint() {
  return (
    <svg
      className="mixer-print"
      viewBox="0 0 360 280"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 93H52V48H126V97M349 204H290V235H181V199" strokeWidth="16" />
      <path
        d="M12 93H52V48H126V97M349 204H290V235H181V199"
        stroke="var(--paper)"
        strokeWidth="6"
      />
      <path
        d="M103 250H144M216 250H257M118 204V250M242 204V250"
        strokeWidth="9"
      />
      <rect
        x="95"
        y="66"
        width="170"
        height="154"
        rx="43"
        fill="var(--paper)"
      />
      <path
        d="M95 126Q116 109 139 126T181 126T223 126T265 126V177Q265 220 222 220H138Q95 220 95 177Z"
        fill="var(--cyan)"
      />
      <path d="M84 96H276M180 50V197" strokeWidth="7" />
      <rect x="150" y="17" width="60" height="37" fill="var(--pink)" />
      <path d="M147 54H213M163 26V45M179 26V45M195 26V45M110 143H127M110 158H120M110 173H127" />
      <path
        className="mixer-blade"
        d="M138 153L180 166L222 153V185L180 172L138 185Z"
        fill="var(--yellow)"
      />
      <circle cx="180" cy="169" r="8" fill="var(--paper)" />
      <path d="M238 93V50H280" />
      <circle cx="286" cy="50" r="34" fill="var(--yellow)" />
      <path d="M264 50H270M302 50H308M286 28V34M271 35L275 39" />
      <path className="mixer-needle" d="M286 50L300 35" />
      <circle cx="286" cy="50" r="4" fill="currentColor" />
      <g fill="var(--paper)" strokeWidth="3">
        <circle cx="237" cy="142" r="6" />
        <circle cx="248" cy="160" r="4" />
        <circle cx="155" cy="199" r="5" />
      </g>
      <path d="M24 174H74M49 149V199M307 134H343M325 116V152" strokeWidth="6" />
    </svg>
  );
}

export default function Membership({ page = false }) {
  const open = recruitmentOpen();
  const Title = page ? "h1" : "h2";
  return (
    <div className="wrap">
      <section className="joinbox" id="membership">
        <div className="recruit-copy">
          <span className="kicker">
            {open ? "Applications open" : "Applications closed"}
          </span>
          <Title>
            {page ? (
              "Join ChESS"
            ) : (
              <>
                Find your place <span>at ChESS</span>
              </>
            )}
          </Title>
          <p>
            {page
              ? "From organising ChemKriti to designing infographics, there are many ways to contribute."
              : "Help plan a festival, share your ideas or mentor a student."}
          </p>
          {page ? (
            open ? (
              <Action to="#intake">How to apply</Action>
            ) : (
              <Action to={socials.Instagram} icon="arrow-up-right">
                Follow ChESS on Instagram for intake dates
              </Action>
            )
          ) : (
            <Action to="/join" icon="arrow-up-right">
              Get involved
            </Action>
          )}
        </div>
        <MixerPrint />
      </section>
    </div>
  );
}
