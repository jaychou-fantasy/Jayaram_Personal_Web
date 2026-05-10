"use client";

import { PLANET_RADIUS } from "@/utils/constants";
import PlanetTerrain from "./PlanetTerrain";
import Trees from "./Trees";
import GrassPatches from "./GrassPatches";
import Rocks from "./Rocks";
import River from "./River";
import CaveEntrance from "./CaveEntrance";
import Signpost from "./Signpost";
import WoodenSpaceship from "./WoodenSpaceship";
import GravityWell from "@/components/planets/shared/GravityWell";

/**
 * Timber Hearth — the player's birth planet.
 * Warm, grassy, with trees, river, caves, signpost, and spaceship.
 */
export default function TimberHearthScene() {
  return (
    <>
      <PlanetTerrain />
      <GrassPatches />
      <Rocks />
      <Trees />
      <River />
      <CaveEntrance />
      <Signpost />
      <WoodenSpaceship />
      <GravityWell
        id="timber-hearth"
        center={[0, 0, 0]}
        radius={PLANET_RADIUS}
      />
    </>
  );
}
