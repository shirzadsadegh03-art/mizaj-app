import React from "react";
import {registerRoot} from "remotion";
import {Composition} from "remotion";
import {AttariReel} from "./Reel";

const Root = () => <Composition id="AttariReel" component={AttariReel} durationInFrames={450} fps={30} width={1080} height={1920} />;
registerRoot(Root);
