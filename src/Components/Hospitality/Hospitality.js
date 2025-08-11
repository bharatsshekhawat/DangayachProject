import classes from "./Hospitality.module.css";

const Hospitality = () => {
  return (
    <div className={classes.container}>
      <div className={classes.title}>
        <h1>Join The Future of Hospitality</h1>
      </div>
      <div className={classes.containerTitle}>
        <div className={classes.titleOfHospitality}>
          <h1>
            Dangayach School Of <br /> Hotel Management
          </h1>
        </div>
        <a href="https://www.dshmjaipur.com/">
          <button>Know More</button>
        </a>
      </div>
      <div className={classes.infoContainer}>
        <div className={classes.hospitalityBox1}>
          <h1>Framing the Future of Hospitality</h1>
          <h2>
            Where Education <br /> Meets <br /> Empowerment{" "}
          </h2>
          <p>
            The Dangayach School of Hotel Management, an embodiment of the
            Dangayach Group's unwavering commitment to excellence, nurtures
            aspiring leaders in the realm of hospitality. Through a holistic
            curriculum, state-of-the-art facilities, and esteemed faculty, the
            school equips students with knowledge, skills, and values that
            redefine service standards. Graduates carry a prestigious legacy,
            poised to make a lasting impact on the global hospitality landscape.
          </p>
        </div>
        <div className={classes.hospitalityBox2}>
          <picture>
            <img src={require("../../Images/DSHM1.JPG")} alt="DSHM" />
          </picture>
        </div>
      </div>
    </div>
  );
};

export default Hospitality;
