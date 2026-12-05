import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Dealers.css";
import "../assets/style.css";
import positive_icon from "../assets/positive.png"
import neutral_icon from "../assets/neutral.png"
import negative_icon from "../assets/negative.png"
import review_icon from "../assets/reviewbutton.png"
import Header from '../Header/Header';

// Django may return the dealer either as a list (Mongo find) or a single object.
const firstDealer = (d) => (Array.isArray(d) ? d[0] || {} : d || {});

const Dealer = () => {
  const [dealer, setDealer] = useState({});
  const [reviews, setReviews] = useState([]);
  const [unreviewed, setUnreviewed] = useState(false);

  const { id } = useParams();
  const dealer_url = `/djangoapp/dealer/${id}`;
  const reviews_url = `/djangoapp/reviews/dealer/${id}`;
  const post_review = `/postreview/${id}`;

  const get_dealer = async () => {
    const res = await fetch(dealer_url, { method: "GET" });
    const retobj = await res.json();
    if (retobj.status === 200) {
      setDealer(firstDealer(retobj.dealer));
    }
  };

  const get_reviews = async () => {
    const res = await fetch(reviews_url, { method: "GET" });
    const retobj = await res.json();
    if (retobj.status === 200) {
      const list = Array.from(retobj.reviews || []);
      if (list.length > 0) {
        setReviews(list);
      } else {
        setUnreviewed(true);
      }
    } else {
      setUnreviewed(true);
    }
  };

  const senti_icon = (sentiment) =>
    sentiment === "positive" ? positive_icon : sentiment === "negative" ? negative_icon : neutral_icon;

  useEffect(() => {
    get_dealer();
    get_reviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const isLoggedIn = sessionStorage.getItem("username") != null;

  return (
    <div style={{ margin: "20px" }}>
      <Header />
      <div style={{ marginTop: "10px" }}>
        <h1 style={{ color: "grey" }}>
          {dealer.full_name}
          {isLoggedIn ? (
            <a href={post_review}>
              <img src={review_icon} style={{ width: '10%', marginLeft: '10px', marginTop: '10px' }} alt='Post Review' />
            </a>
          ) : null}
        </h1>
        <h4 style={{ color: "grey" }}>
          {dealer['city']}, {dealer['address']}, Zip - {dealer['zip']}, {dealer['state']}
        </h4>
      </div>
      <div className="reviews_panel">
        {reviews.length === 0 && unreviewed === false ? (
          <span>Loading Reviews....</span>
        ) : unreviewed === true ? (
          <div>No reviews yet! </div>
        ) : (
          reviews.map((review, idx) => (
            <div className='review_panel' key={review.id || idx}>
              <img src={senti_icon(review.sentiment)} className="emotion_icon" alt='Sentiment' />
              <div className='review'>{review.review}</div>
              <div className="reviewer">{review.name} {review.car_make} {review.car_model} {review.car_year}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dealer;
