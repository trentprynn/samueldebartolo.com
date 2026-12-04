// Keep these in sync with the shell gutters and the 32px two-column gap.
const singleColumn =
  "(max-width: 360px) calc(100vw - 40px), (max-width: 600px) calc(100vw - 48px)";

export const projectTileSizes = `${singleColumn}, (max-width: 900px) calc((100vw - 96px) / 2), (max-width: 1260px) calc((100vw - 112px) / 2), 574px`;
export const projectOpeningSizes = `${singleColumn}, (max-width: 900px) calc(100vw - 64px), (max-width: 1260px) calc(100vw - 80px), 1180px`;
