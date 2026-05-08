"use client";

import Crosshair from "./Crosshair";
import InteractionPrompt from "./InteractionPrompt";
import ControlsHint from "./ControlsHint";

/**
 * HTML overlay layer rendered OUTSIDE the 3D Canvas.
 * Contains crosshair, interaction prompts, controls hint, etc.
 */
export default function UIOverlay() {
  return (
    <>
      <Crosshair />
      <InteractionPrompt />
      <ControlsHint />
    </>
  );
}
