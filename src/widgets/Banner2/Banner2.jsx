
import styles from "./Banner2.module.scss";

import bannerImage from "../../shared/images/Banner2.png";
import qualityIcon from "../../shared/icons/Banner1Img1.png";
import secureIcon from "../../shared/icons/Banner1Img2.png";
import shippingIcon from "../../shared/icons/Banner1Img3.png";
import FeatureItem from "../../components/FeatureItem/FeatureItem";

const features = [
  {
    icon: qualityIcon,
    title: "Best Quality",
    description: "All of our furniture uses the best materials and choices.",
  },
  {
    icon: secureIcon,
    title: "100% Secure",
    description: "All of our furniture uses the best materials and choices.",
  },
  {
    icon: shippingIcon,
    title: "Free Shipping",
    description: "All of our furniture uses the best materials and choices.",
  },
];

export default function Banner2() {
  return (
    <section className={styles.banner}>
      <div className={styles.image}>
        <img src={bannerImage} alt="Living room" />
      </div>

      <div className={styles.content}>
        <h2>About Us</h2>

        <p className={styles.description}>
          All of our furniture uses the best materials and choices for our
          customers. We make sure you get the best quality items for your
          interior.
        </p>

        <div className={styles.features}>
          {features.map((feature) => (
            <FeatureItem key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
