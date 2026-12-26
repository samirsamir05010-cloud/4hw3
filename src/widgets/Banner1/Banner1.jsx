import styles from "./Banner1.module.scss";
import bannerImage from "../../shared/images/Banner1.png";

export default function Banner1() {
  return (
    <section className={styles.banner}>
      <div className={styles.image}>
        <img src={bannerImage} alt="Modern white chair" />
      </div>

      <div className={styles.content}>
        <h1>We Help You Make Modern Furniture</h1>

        <p>
          All of our furniture uses the best materials and choices for our
          customers. We make sure you get the best quality items for your
          interior.
        </p>

        <button type="button">Explore More</button>
      </div>
    </section>
  );
}
