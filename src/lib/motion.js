// Shared choreography. CSS tokens are derived here to keep timings in one place.
export const motionSettings = {
  quick: 0.16,
  settle: 0.28,
  reveal: 0.42,
  loop: 1.2,
  ease: [0.22, 1, 0.36, 1],
  spring: { type: "spring", stiffness: 380, damping: 30, mass: 0.7 },
  pointer: { stiffness: 210, damping: 24, mass: 0.6 },
  entrance: 12,
  magneticDistance: 6,
  tiltLimit: 2.5,
  stagger: 0.04,
  staggerLimit: 0.12,
};

export const motionTokens = {
  "--motion-quick": `${motionSettings.quick}s`,
  "--motion-settle": `${motionSettings.settle}s`,
  "--motion-reveal": `${motionSettings.reveal}s`,
  "--motion-loop": `${motionSettings.loop}s`,
  "--motion-ease": `cubic-bezier(${motionSettings.ease.join(",")})`,
};
