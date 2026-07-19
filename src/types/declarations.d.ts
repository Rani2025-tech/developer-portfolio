// ============================================================
// src/types/declarations.d.ts
// Ambient type declarations for non-TypeScript modules.
// ============================================================

// CSS Modules — tells TypeScript that importing a .module.css
// file returns an object of string class names.
declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}

// Plain CSS side-effect imports (e.g. import './styles/index.css')
declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}

// Image assets
declare module '*.svg' {
  const src: string;
  export default src;
}
declare module '*.png' {
  const src: string;
  export default src;
}
declare module '*.jpg' {
  const src: string;
  export default src;
}
declare module '*.jpeg' {
  const src: string;
  export default src;
}
declare module '*.webp' {
  const src: string;
  export default src;
}
declare module '*.avif' {
  const src: string;
  export default src;
}
