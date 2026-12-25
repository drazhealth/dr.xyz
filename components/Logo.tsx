import Signature from "@/components/Signature";

/**
 * Dr.xyz logo: the wordmark image with the "az" signature drawn as SVG on top,
 * so the signature can write itself. Geometry matches /brand/logo.png (974×366).
 */
export default function Logo({ id, white = false, write = true }: { id: string; white?: boolean; write?: boolean }) {
  return (
    <span className={`logo${white ? " logo--white" : ""}`}>
      <img src={white ? "/brand/wordmark-white.png" : "/brand/wordmark.png"} alt="Dr.xyz Global Healthcare" width={974} height={366} />
      <Signature id={id} className={`logo__az${write ? " is-writing" : ""}`} />
    </span>
  );
}
