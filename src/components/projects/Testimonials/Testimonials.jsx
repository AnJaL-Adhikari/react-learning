import React from 'react'
import { useState } from 'react'
import './Testimonials.css'
const Testimonials = () => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [

    {
      quote: "This is the best product I've ever used!",
      author: "Jane Doe"
    },
    {
      quote: "Amazing quality and excellent customer service. Highly recommended!",
      author: "John Smith"
    },
    {
      quote: "I am extremely satisfied with my purchase. It exceeded my expectations!",
      author: "Emily Johnson"
    },
    {
      quote: "The product is easy to use and works perfectly. Absolutely love it!",
      author: "Michael Brown"
    },
    {
      quote: "Great experience from start to finish. I would definitely buy again!",
      author: "Sarah Wilson"
    },
    {
      quote: "Fantastic product! It has made my daily work so much easier.",
      author: "David Miller"
    },
    {
      quote: "Worth every penny. The quality is outstanding!",
      author: "Olivia Davis"
    },
    {
      quote: "I wasn't expecting such great results. Truly impressed!",
      author: "Daniel Garcia"
    },
    {
      quote: "Simple, reliable, and exactly what I was looking for.",
      author: "Sophia Martinez"
    },
    {
      quote: "Excellent product with a smooth user experience. Five stars!",
      author: "James Anderson"
    }

  ]

  const handlePrevClick = () => {
    setCurrentIndex(
      (currentIndex + testimonials.length - 1) % testimonials.length
    );
  };

  const handleNextClick = () => {
    setCurrentIndex(
      (currentIndex + 1) % testimonials.length
    );
  }

  return (
    <div className='testimonials'>
      <div className="testimonials-quote">
        {testimonials[currentIndex].quote}
      </div>

      <div className="testimonials-author">
        - {testimonials[currentIndex].author}
      </div>

      <div className="testimonials-nav">
        <button onClick={handlePrevClick}>Prev</button>
        <button onClick={handleNextClick}>Next</button>
      </div>
    </div>
  )
}

export default Testimonials


// App.jsx

/*
import React from 'react'
import { accordionData } from "./projects/Accordion/content"
import Accordion from './projects/Accordion/Accordion'
const App = () => {
  return (
    <div>
      {accordionData.map(({ title, content }) => (
        <Accordion title={title} content={content} />
      ))}

    </div>
  )
}

export default App

*/