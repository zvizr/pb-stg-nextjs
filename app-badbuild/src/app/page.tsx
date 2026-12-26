export default function BrokenPage() {
  const bad: number = "intentional-compile-error";
  return <main>{bad}</main>;
}
