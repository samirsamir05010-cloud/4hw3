import styles from "./FeatureItem.module.scss";

export default function FeatureItem({ icon, title, description }) {
  return (
    <article className={styles.feature}>
      <img src={icon} alt="" />
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
