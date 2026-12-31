import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import LeafSpray from "@/components/events/LeafSpray";
import { nmgFeatured, NMG_NAME, NMG_PATH } from "@/lib/events/nourishMoveGlow";
import { displayFont } from "@/lib/fonts";
import ashley from "@/public/images/events/nourish-2027/ashley-mcintyre.jpg";
import jessica from "@/public/images/events/nourish-2027/jessica-simone.jpg";
import styles from "./EventFeature.module.css";

const HOSTS = [
  { name: "Ashley McIntyre, CNS, LDN", practice: "The Elevated Plate", photo: ashley },
  { name: "Jessica Simone, MSN, AGNP-C", practice: "Harmony Med Spa", photo: jessica },
];

/** Event feature in the flyer's navy, green and white. No package prices or drug names: ads can land on the homepage. */
export default function EventFeature() {
  return (
    <section className={`${styles.feature} ${displayFont.variable}`} aria-labelledby="event-feature-title" data-no-reveal>
      <LeafSpray className={styles.leaf} />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.date}><span>Friday, January 15, 2027</span><span>5–7 PM</span></p>
          <h2 id="event-feature-title">{NMG_NAME}</h2>
          <p className={styles.collab}>In collaboration with The Elevated Plate</p>
          <p className={styles.text}>Spend a free evening with a nutrition specialist and a medical provider. Learn how personal guidance and your own health data can shape a plan for long-term wellness.</p>
          <div className={styles.actions}>
            <Link href={NMG_PATH} className={styles.cta}>RSVP for January 15 <ArrowRight size={18} aria-hidden="true" /></Link>
            <span>Harmony Med Spa, Sarasota</span>
          </div>
        </div>
        <ul className={styles.hosts} aria-label="Your hosts">
          {HOSTS.map((host) => (
            <li key={host.name}>
              <span className={styles.portrait}><Image src={host.photo} alt="" fill sizes="(max-width: 700px) 44vw, 240px" /></span>
              <strong>{host.name}</strong>
              <span>{host.practice}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Homepage band, Jan 1 until the event ends. Request-time HTML, so it starts and stops without a deploy. */
export async function HomeEventBand() {
  await connection();
  return nmgFeatured() ? <EventFeature /> : null;
}
