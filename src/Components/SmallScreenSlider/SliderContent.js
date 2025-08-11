import classes from "./Slider.module.css";

function SliderContent({ activeIndex, sliderImage, sliderImageTwo }) {
  return (
    <section>
      {sliderImage.map((slide, index) => (
        <div
          key={index}
          className={`${classes.slides} ${
            index === activeIndex ? classes.active : classes.inactive
          }`}
        >
          <img className={classes["slide-image"]} src={slide.urls} alt="" />
        </div>
      ))}
    </section>
  );
}

export default SliderContent;
