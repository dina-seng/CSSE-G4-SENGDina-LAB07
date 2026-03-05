import React from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import {useState} from 'react'
import { ALL_IMAGES } from "../data/imagesData";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [index, setIndex] = useState(0);

  const last = index === ALL_IMAGES.length - 1 ;
  const first = index === 0;

  /* You will need to hanle the click on left and right button */

  function handleClickRight(){
      if(!last){
        setIndex(index + 1);
      }else{
        setIndex(0);
      }
  } 

  function handleClickLeft(){   
    if(!first){
      setIndex(index - 1);
    }
    else{
      setIndex(ALL_IMAGES.length - 1);
    }
  } 





  /* You will need to manage the cases when we are on the last image or first image*/  


  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={handleClickLeft}/>

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={ALL_IMAGES[index].src} alt={ALL_IMAGES[index].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={handleClickRight}/>
    </div>
  );
};



