// CSS Modules: we type as `any` to keep ergonomic access (`classes.root`)
// under strict mode + noUncheckedIndexedAccess. Typos surface at runtime/Storybook.
declare module '*.module.css' {
  const classes: { [key: string]: string } & { __cssModule: true };
  export default classes;
}
