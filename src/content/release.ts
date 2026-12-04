export const nextRelease: { version: string; date: string } = { version: "", date: "" };

export const isReleased = nextRelease.version !== "";

export const byRelease = <T,>(before: T, after: T): T => (isReleased ? after : before);
