"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import {
  registerGravityWell,
  unregisterGravityWell,
} from "@/systems/gravityRegistry";

interface GravityWellProps {
  id: string;
  center: [number, number, number];
  radius: number;
}

/**
 * Declarative gravity source.
 * Registers itself in the gravity registry on mount, unregisters on unmount.
 */
export default function GravityWell({ id, center, radius }: GravityWellProps) {
  const source = useMemo(
    () => ({
      id,
      center: new THREE.Vector3(...center),
      radius,
    }),
    [id, center, radius]
  );

  useEffect(() => {
    registerGravityWell(source);
    return () => unregisterGravityWell(id);
  }, [source, id]);

  return null;
}
