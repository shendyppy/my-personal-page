"use client";

import { Dots, Line, Solid } from "@/lib/iso/draw";
import { translateAlong } from "@/lib/iso/iso-kit";
import "@/lib/iso/iso.css";

import {
  BASE_ART,
  BELT_ART,
  BELT_LANE_CLIP,
  BELT_TOP,
  BODY_ART,
  BUTTON_CAP,
  BUTTON_RING,
  CABLE,
  CARD_ART,
  CARD_RULES,
  DECK_ART,
  DESK_ART,
  MONITOR_ART,
  PUSHER,
  RIBS,
  ROD_CLIP,
  TRAYS,
} from "./geometry";
import { SpecMachineLive } from "./live";
import { labelOf, type PartKey } from "./parts";
import { GEARS, gearAngles, gearPaths, HEIGHT, OUTPUTS, P, PUSH_X, WIDTH } from "./view";
import "./spec-machine.css";

/** Cards in flight during a run; the live code shows and moves them. */
const CARDS = 9;

const SUMMARY = "Epics, stories and tasks, ready for engineering";

const part = (key: PartKey) => ({ "data-part": key, tabIndex: 0, role: "img", "aria-label": labelOf(key) });

const Base = () => (
  <g className="mat m-wood">
    <path className="iso-halo" d={BASE_ART.halo} />
    {BASE_ART.feet.map(([flange, foot], i) => (
      <g key={i} className="mat m-ink">
        <Solid paths={flange} tone="hi" />
        <Solid paths={foot} tone="hi" />
      </g>
    ))}
    <Solid paths={BASE_ART.slab} tone="hi" inner={<Line d={BASE_ART.seam} tone="faint" />} />
    <Line d={BASE_ART.groove} tone="faint" />
    <Line d={BASE_ART.screwRings} tone="lo" />
    <Dots points={BASE_ART.screws} size={0.6} tone="hi" />
    <g className="mat m-paper">
      <Solid paths={BASE_ART.ruler} tone="mid" crease="none" />
      <Line d={BASE_ART.rulerMinor} tone="lo" />
      <Line d={BASE_ART.rulerMajor} tone="hi" />
    </g>
  </g>
);

const Body = () => (
  <g>
    <g className="mat m-ink">
      <path className="iso-halo" d={BODY_ART.halo} />
      <Solid paths={BODY_ART.skirt} tone="hi" />
    </g>
    <g className="mat m-tomato">
      <Solid paths={BODY_ART.case} tone="hi" inner={<Line d={BODY_ART.trim} tone="faint" />} />
      <Line d={BODY_ART.vents} tone="hi" />
    </g>
    <g className="mat m-ink">
      <Solid paths={BODY_ART.slot} tone="hi" />
    </g>
    <g {...part("sheet")}>
      <g className="mat m-cream">
        <Solid paths={BODY_ART.frame} tone="hi" />
      </g>
      <g transform={BODY_ART.sheet}>
        <rect className="sm-paper" x={3} y={3} width={34} height={28} rx={0.6} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} className="sm-rule" d={`M7 ${9 + i * 3.6}H${i % 3 === 2 ? 22 : 33}`} data-free="" />
        ))}
        <path className="sm-rule sm-rule-head" d="M7 5.8H20" data-free="" />
      </g>
    </g>
    <g {...part("panel")}>
      <g className="mat m-cream">
        <Solid paths={BODY_ART.panel} tone="hi" />
        <Dots points={BODY_ART.panelScrews} size={0.6} tone="hi" />
        <Solid paths={BODY_ART.name} tone="mid" />
        <Line d={BODY_ART.nameRules} tone="lo" free />
      </g>
      <g className="mat m-ink">
        {BODY_ART.windows.map((w, i) => (
          <Solid key={i} paths={w} tone="hi" />
        ))}
        <Line d={BODY_ART.flaps} tone="lo" />
      </g>
      {OUTPUTS.map((o, i) => (
        <g key={o.key} className={`mat ${o.material} sm-lamp`} data-live={`lamp-${i}`}>
          <circle cx={Math.round(BODY_ART.lamps[i][0] * 10) / 10} cy={Math.round(BODY_ART.lamps[i][1] * 10) / 10} r={2.4} />
        </g>
      ))}
    </g>
    <g className="mat m-cream">
      <Solid paths={BODY_ART.deck} tone="hi" />
      <Dots points={BODY_ART.deckScrews} size={0.6} tone="hi" />
    </g>
  </g>
);

const Deck = () => (
  <g>
    <g {...part("gears")}>
      <Line d={DECK_ART.gearSeats} tone="faint" />
      {GEARS.map((g, i) => (
        <g key={i} className="mat m-brass" data-live={`gear-${i}`}>
          <Solid paths={gearPaths(g, gearAngles(0)[i])} tone="hi" />
        </g>
      ))}
      {DECK_ART.axles.map(([hub, pin], i) => (
        <g key={i} className="mat m-ink">
          <Solid paths={hub} tone="hi" />
          <Solid paths={pin} tone="hi" />
        </g>
      ))}
    </g>
    <g {...part("hopper")}>
      <g className="mat m-ink">
        <Solid paths={DECK_ART.neck} tone="hi" />
      </g>
      <g className="mat m-sun">
        <Solid paths={DECK_ART.hopperFloor} tone="hi" />
        {DECK_ART.backWalls.map((w, i) => (
          <Solid key={i} paths={w} tone="hi" />
        ))}
      </g>
      <g data-live="pile">
        <g className="mat m-paper">
          {DECK_ART.crumples.map((c, i) => (
            <Solid key={i} paths={c} tone="mid" />
          ))}
        </g>
        <g className="mat m-sky">
          <Solid paths={DECK_ART.bubble} tone="hi" />
          <Dots points={DECK_ART.bubbleDots} size={0.9} tone="hi" />
        </g>
        <g className="mat m-paper">
          <Solid paths={DECK_ART.page} tone="mid" />
          <Line d={DECK_ART.pageRules} tone="lo" free />
        </g>
        <g className="mat m-sun">
          <Solid paths={DECK_ART.sticky} tone="hi" />
          <Line d={DECK_ART.stickyRules} tone="mid" free />
        </g>
      </g>
      <g className="mat m-sun">
        {DECK_ART.frontWalls.map((w, i) => (
          <Solid key={i} paths={w} tone="hi" inner={i ? <Line d={DECK_ART.rimBand} tone="faint" /> : null} />
        ))}
      </g>
    </g>
    <g className="sm-button" data-live="button" role="button" tabIndex={0} aria-label="Feed the machine a request">
      <g className="mat m-ink">
        <Solid paths={DECK_ART.buttonCollar} tone="hi" />
        <Solid paths={DECK_ART.buttonStem} tone="hi" />
      </g>
      <g className="mat m-tomato" data-live="cap">
        <Solid paths={BUTTON_CAP} tone="hi" lit />
        <Line d={BUTTON_RING} tone="faint" />
      </g>
    </g>
  </g>
);

const Conveyor = () => (
  <g {...part("belt")}>
    <g className="mat m-ink">
      <Line d={CABLE.run} tone="hi" className="sm-cable" />
      {CABLE.plugs.map((p, i) => (
        <Solid key={i} paths={p} tone="hi" />
      ))}
    </g>
    <g className="mat m-cream">
      {BELT_ART.legs.map(([foot, post], i) => (
        <g key={i}>
          <Solid paths={foot} tone="hi" />
          <Solid paths={post} tone="hi" />
        </g>
      ))}
    </g>
    <g className="mat m-teal">
      {BELT_ART.housings.map((h, i) => (
        <Solid key={i} paths={h} tone="hi" />
      ))}
    </g>
    <g className="mat m-ink">
      {BELT_ART.housingCaps.map((c, i) => (
        <Solid key={i} paths={c} tone="hi" />
      ))}
    </g>
    <g className="mat m-cream">
      <Solid paths={BELT_ART.rail} tone="hi" />
      <Dots points={BELT_ART.railScrews} size={0.55} tone="hi" />
    </g>
    <g className="mat m-ink">
      <Solid paths={BELT_ART.belt} tone="hi" inner={<Line d={BELT_ART.beltSeam} tone="faint" />} />
      <clipPath id="sm-belt">
        <path d={BELT_TOP} />
      </clipPath>
      <g clipPath="url(#sm-belt)">
        <g data-live="ribs">
          <Line d={RIBS} tone="faint" />
        </g>
      </g>
    </g>
  </g>
);

const Trays = () => (
  <g>
    {TRAYS.map((t, i) => (
      <g key={i} {...part(`tray-${i}` as PartKey)}>
        <g className={`mat ${OUTPUTS[i].material}`}>
          <Solid paths={t.floor} tone="hi" />
          {t.back.map((w, k) => (
            <Solid key={k} paths={w} tone="hi" />
          ))}
        </g>
        <g className="mat m-paper" data-live={`stack-${i}`}>
          <Solid paths={t.stack} tone="mid" inner={<Line d={t.stackSeams} tone="faint" className="sm-seams" />} />
        </g>
        <g className={`mat ${OUTPUTS[i].material}`} data-live={`drop-${i}`} opacity={0}>
          <Solid paths={CARD_ART} tone="hi" />
          <Line d={CARD_RULES} tone="hi" free />
        </g>
        <g className={`mat ${OUTPUTS[i].material}`}>
          {t.front.map((w, k) => (
            <Solid key={k} paths={w} tone="hi" />
          ))}
        </g>
        <g className="mat m-paper">
          <Solid paths={t.label} tone="mid" />
        </g>
      </g>
    ))}
  </g>
);

/** Pushers and cards in flight are drawn over the trays: they always ride above the tray walls. */
const Movers = () => (
  <g>
    {PUSH_X.map((x, i) => (
      <g key={i} transform={translateAlong(P, [x - PUSH_X[0], 0, 0])}>
        <clipPath id={`sm-rod-${i}`}>
          <path d={ROD_CLIP} />
        </clipPath>
        <g clipPath={`url(#sm-rod-${i})`}>
          <g className="mat m-ink" data-live={`rod-${i}`}>
            <Solid paths={PUSHER.rod} tone="hi" />
          </g>
        </g>
        <g className="mat m-teal" data-live={`paddle-${i}`}>
          <Solid paths={PUSHER.paddle} tone="hi" />
        </g>
      </g>
    ))}
    <clipPath id="sm-belt-lane">
      <path d={BELT_LANE_CLIP} />
    </clipPath>
    <g clipPath="url(#sm-belt-lane)">
      {Array.from({ length: CARDS }, (_, k) => (
        <g key={k} className={`mat ${OUTPUTS[k % 3].material}`} data-live={`card-${k}`} opacity={0}>
          <Solid paths={CARD_ART} tone="hi" />
          <Line d={CARD_RULES} tone="hi" free />
        </g>
      ))}
    </g>
  </g>
);

const Monitor = () => (
  <g {...part("monitor")}>
    <g className="mat m-ink">
      <Solid paths={MONITOR_ART.foot} tone="hi" />
      <Solid paths={MONITOR_ART.neck} tone="hi" />
      <Solid paths={MONITOR_ART.body} tone="hi" />
    </g>
    <g className="mat m-paper">
      <Solid paths={MONITOR_ART.glass} tone="mid" />
    </g>
    <g transform={MONITOR_ART.screen} className="sm-ui">
      <rect className="ui-bar" width={MONITOR_ART.screenW} height={4.6} />
      <rect className="ui-side" y={4.6} width={10} height={MONITOR_ART.screenH - 4.6} />
      <rect className="ui-ink" x={13} y={7.6} width={18} height={2.2} rx={0.6} />
      {[0, 1, 2].map((i) => (
        <g key={i} data-live={`ui-card-${i}`}>
          <rect className="ui-card" x={13 + i * 12} y={12.4} width={10.4} height={8.4} rx={0.8} />
          <rect className={`ui-chip-${i}`} x={14.6 + i * 12} y={14} width={5} height={1.6} rx={0.5} />
        </g>
      ))}
      <rect className="ui-cta" x={13} y={23.6} width={14} height={4.4} rx={1.2} />
      <rect className="ui-track" x={30} y={25} width={17} height={1.6} rx={0.8} />
      <rect className="ui-fill" data-live="ui-fill" x={30} y={25} width={11} height={1.6} rx={0.8} />
    </g>
    <Dots points={[MONITOR_ART.power]} size={0.9} tone="hi" />
  </g>
);

const Desk = () => (
  <g>
    <g className="mat m-paper">
      <Solid paths={DESK_ART.saucer} tone="mid" />
    </g>
    <g className="mat m-rose">
      <Solid paths={DESK_ART.handle} tone="hi" />
      <Solid paths={DESK_ART.cup} tone="hi" inner={<Line d={DESK_ART.cupBand} tone="faint" />} />
    </g>
    <g className="mat m-wood">
      <Solid paths={DESK_ART.coffee} tone="mid" crease="none" />
    </g>
    <g className="mat m-sun">
      <Solid paths={DESK_ART.note} tone="hi" />
      <Line d={DESK_ART.noteRules} tone="mid" free />
    </g>
    <g className="mat m-rose">
      <Solid paths={DESK_ART.pot} tone="hi" />
      <Solid paths={DESK_ART.potRim} tone="hi" />
      <Line d={DESK_ART.soil} tone="hi" />
    </g>
    <g className="mat m-leaf">
      <Solid paths={DESK_ART.cactus} tone="hi" inner={<Line d={DESK_ART.ribs} tone="faint" />} />
      <Solid paths={DESK_ART.cactusTop} tone="hi" />
      <Solid paths={DESK_ART.armStub} tone="hi" />
      <Solid paths={DESK_ART.arm} tone="hi" />
      <Solid paths={DESK_ART.armTop} tone="hi" />
    </g>
  </g>
);

/**
 * The hero's world: a machine that turns a fuzzy request into epics, stories and tasks.
 * A client component on purpose: the art is computed from geometry.ts on both sides, so its ~240 KB of
 * path data is sent once as HTML and not again in the RSC payload. At rest it is the final, still frame.
 */
export const SpecMachine = () => (
  <SpecMachineLive summary={SUMMARY}>
    <svg
      key="art"
      className="iso iso-svg"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="group"
      aria-label="The spec machine: a request goes into the hopper and comes out as epics, stories and tasks."
    >
      <Base />
      <Body />
      <Deck />
      <Conveyor />
      <Trays />
      <Movers />
      <Monitor />
      <Desk />
    </svg>
  </SpecMachineLive>
);
