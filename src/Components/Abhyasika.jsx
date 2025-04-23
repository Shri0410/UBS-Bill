import React from "react";
import { Carousel, Container, Row, Col } from "react-bootstrap";
import "./Abhyasika.css";

import Pic1 from "../assets/StudyPoint/1.jpg";
import Pic2 from "../assets/StudyPoint/2.jpg";
import Pic3 from "../assets/StudyPoint/3.jpg";
import Pic4 from "../assets/StudyPoint/4.jpg";
import Pic5 from "../assets/StudyPoint/5.jpg";
import Pic6 from "../assets/StudyPoint/6.jpg";
import Pic7 from "../assets/StudyPoint/7.jpg";
import Pic8 from "../assets/StudyPoint/8.jpg";
import Pic9 from "../assets/StudyPoint/9.jpg";
import Pic10 from "../assets/StudyPoint/10.jpg";
import Pic11 from "../assets/StudyPoint/11.jpg";
import Pic12 from "../assets/StudyPoint/12.jpg";

const Abhyasika = () => {
  const images = [Pic1, Pic2, Pic3, Pic4, Pic5, Pic6, Pic7, Pic8, Pic9, Pic10, Pic11, Pic12];

  const chunkedImages = [];
  for (let i = 0; i < images.length; i += 9) {
    chunkedImages.push(images.slice(i, i + 9));
  }

  return (
    <Container className="gallery-container">
      <h2 className="gallery-heading">Gallery</h2>
      <Carousel interval={5000}>
        {chunkedImages.map((group, index) => (
          <Carousel.Item key={index}>
            <Row>
              {group.map((src, idx) => (
                <Col key={idx} xs={12} sm={6} md={4} className="image-col">
                  <div className="image-container">
                    <img src={src} alt={`img-${idx}`} className="gallery-image" />
                  </div>
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
};

export default Abhyasika;
