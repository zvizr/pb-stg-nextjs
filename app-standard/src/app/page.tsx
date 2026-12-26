export default function BrokenHomePage() {
  const broken: number = "intentional-compile-error";
  return <main>{broken}</main>;
}
