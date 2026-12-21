import React from "react";
import { C, Arrow, Code, Pill, Svg, Text, useScene } from "#kit";
import { ROLE } from "./shared";

const USAGE = [
  "$ gloss Sources",
  "usage: gloss interface ...",
  "       gloss bench ...",
  "       gloss story ...",
].join("\n");

export const Lint: React.FC = () => {
  const { cue } = useScene();
  const notOne = cue("The lint is not one of them");
  const anything = cue("anything else");
  return (
    <>
      <Text x={960} y={110} size={40} color={C.dim} at={cue("The gloss command")}>gloss: three jobs</Text>
      <Pill x={400} y={250} text="gloss" color={ROLE.command} at={cue("The gloss command")} size={40} />
      <Svg>
        <Arrow from={[900, 520]} to={[1020, 520]} at={cue("Xcode")} color={C.dim} />
      </Svg>
      <Pill x={780} y={250} text="interface" color={ROLE.data} at={cue("export the interface")} size={32} />
      <Pill x={1080} y={250} text="story" color={ROLE.story} at={cue("check")} size={32} />
      <Pill x={1400} y={250} text="bench" color={ROLE.command} at={cue("time")} size={32} />
      <Pill x={780} y={520} text="swiftlucid" color={ROLE.warning} at={notOne} size={34} />
      <Text x={780} y={585} size={28} color={C.dim} at={cue("Swift Lucid")}>the lint, from Swift Lucid</Text>
      <Pill x={1420} y={520} text="Xcode · build server · commit hook" color={ROLE.consumer} at={cue("Xcode")} size={28} />
      <Text x={120} y={700} size={30} color={C.dim} anchor="left" at={cue("by the project's house style")}>gloss shows its findings by the house style: .swiftlucid.json</Text>
      <Code code={USAGE} x={120} y={770} size={28} at={anything} cps={40} />
      <Pill x={1100} y={800} text="64  usage" color={ROLE.warning} at={cue("sixty-four")} size={32} />
    </>
  );
};
