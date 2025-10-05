import { FaStar } from "react-icons/fa";
import reviews from '../../assets/images/reviews-graph.png'
export default function Reviews() {
    const reviewsData = [
        {
            rating: 5,
            name: "Elliot",
            date: "January 3, 2023",
            text: "The beach bum is such an awesome van! Such a comfortable trip. We had it for 2 weeks and there was not a single issue. Super clean when we picked it up and the host is very comfortable and understanding. Highly recommend!",
            id: "1",
        },
        {
            rating: 5,
            name: "Sandy",
            date: "December 12, 2022",
            text: "This is our third time using the Modest Explorer for our travels and we love it! No complaints, absolutely perfect!",
            id: "2",
        },
    ]

    const reviewsEls = reviewsData.map(review => {
        const starsEl = new Array(review.rating).fill(
            <FaStar style={{ color: "#FF8C38", fontSize: "1.25rem" }} />
        )
        return (
            <div className="review">
                <div>
                    {starsEl}
                </div>
                <div>
                    <span className="bold">{review.name}</span>
                    <span className="review-date">{review.date}</span>
                </div>
                <p>{review.text}</p>
            </div>
        )
    })
    return (
        <div className="reviews-page">
            <div className="intro">
                <h1>Your Reviews</h1>
                <span>
                    last <span className="thirty-days">30 days</span>
                </span>
            </div>

            <img src={reviews} />
            <div className="reviews">
                <h2>Reviews ({reviewsData.length})</h2>
                {reviewsEls}
            </div>
        </div>
    )
}