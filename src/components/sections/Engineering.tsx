import { MobileSpotlight } from "./MobileSpotlight";
import { Philosophy } from "./Philosophy";
import { TechnicalSkills } from "./TechnicalSkills";

/** #engineering — technical capabilities followed by engineering philosophy. */
export function Engineering() {
  return (
    <section id="engineering" aria-labelledby="engineering-title" className="container-page py-24 md:py-36">
      <TechnicalSkills />
      <MobileSpotlight />
      <Philosophy />
    </section>
  );
}
