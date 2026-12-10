import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getRecipeById, createRecipeReview } from "../services/recipeServices";
import { getRecipeImage } from "../components/Recipecard";
import { useAuth } from "../context/AuthContext";

function RecipeDetails(){
    const {id } = useParams();
    const { isAuthenticated } = useAuth();

    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState("");
    const [rating, setRating] = useState("5");
    const [comment, setComment] = useState("");
    const [reviewError, setReviewError] = useState("");
    const [reviewMessage, setReviewMessage] = useState("");
    const [submittingReview, setSubmittingReview] = useState(false);

    useEffect(()=>{
        async function fetchRecipes(){
            try{
                const data = await getRecipeById(id);
            setRecipe(data);
        } catch(error){
            setError(
                error.response?.data?.message ||
                "unable to load recipe"
            );
        }
        }
        fetchRecipes();
    },[id]);

    async function handleReviewSubmit(event) {
        event.preventDefault();
        setSubmittingReview(true);
        setReviewError("");
        setReviewMessage("");

        try {
            const result = await createRecipeReview(id, {
                rating: Number(rating),
                comment
            });
            setRecipe(previous => ({ ...previous, ...result }));
            setComment("");
            setReviewMessage(result.message);
        } catch (requestError) {
            setReviewError(
                requestError.response?.data?.message ||
                "Unable to save your review. Please try again."
            );
        } finally {
            setSubmittingReview(false);
        }
    }

    if(error){
        return <h2>{error}</h2>
    }
    if(!recipe){
        return <p>Loading recipe....</p>
    }

    const dishImage = getRecipeImage(recipe);

    return(
        <div>
            <h1>{recipe.title}</h1>
            {dishImage && (
                <figure className="recipe-detail-image">
                    <img src={dishImage} alt={recipe.title} />
                    {dishImage === "/masala-dosa.jpg" && (
                        <figcaption>
                            Photo by <a href="https://commons.wikimedia.org/wiki/File:Masala_Dosa_in_Banana_Leaf_with_Chutney.jpg" target="_blank" rel="noreferrer">ideowl</a>, licensed under{" "}
                            <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>.
                        </figcaption>
                    )}
                </figure>
            )}
            <p> category: {recipe.category}</p>
            <p>cooking Time: {recipe.cookingTime}</p>
            <p>Description:{recipe.description}</p>
            <section className="recipe-reviews">
                <h2>Reviews &amp; Ratings</h2>
                <p className="review-summary">
                    {recipe.reviewCount
                        ? `${recipe.averageRating.toFixed(1)} out of 5 from ${recipe.reviewCount} review${recipe.reviewCount === 1 ? "" : "s"}`
                        : "No reviews yet. Be the first to review this recipe."}
                </p>

                {isAuthenticated ? (
                    <form onSubmit={handleReviewSubmit}>
                        <label htmlFor="review-rating">Your rating</label>
                        <select
                            id="review-rating"
                            value={rating}
                            onChange={event => setRating(event.target.value)}
                        >
                            <option value="5">5 - Excellent</option>
                            <option value="4">4 - Very good</option>
                            <option value="3">3 - Good</option>
                            <option value="2">2 - Fair</option>
                            <option value="1">1 - Poor</option>
                        </select>

                        <label htmlFor="review-comment">Your review</label>
                        <textarea
                            id="review-comment"
                            value={comment}
                            onChange={event => setComment(event.target.value)}
                            minLength={3}
                            maxLength={1500}
                            rows={4}
                            required
                        />

                        {reviewError && <p className="form-error" role="alert">{reviewError}</p>}
                        {reviewMessage && <p className="form-success" role="status">{reviewMessage}</p>}

                        <button className="btn-primary" type="submit" disabled={submittingReview}>
                            {submittingReview ? "Submitting..." : "Submit Review"}
                        </button>
                    </form>
                ) : (
                    <p><Link to="/login">Log in</Link> to leave a review.</p>
                )}

                <div className="review-list">
                    {recipe.reviews?.map(review => (
                        <article className="review-item" key={review._id}>
                            <div className="review-item-heading">
                                <strong>{review.user?.name || "CookBook member"}</strong>
                                <span>{review.rating} / 5</span>
                            </div>
                            <p>{review.comment}</p>
                            <time dateTime={review.createdAt}>
                                {new Date(review.createdAt).toLocaleDateString()}
                            </time>
                        </article>
                    ))}
                </div>
            </section>
            <h2>Ingredients</h2>
            <ul>
                {recipe.ingredients.map((ingredient, index)=>(
                    <li key={index}>{ingredient}</li>
                ))}
            </ul>
            <h2>Instructions</h2>
            <ol>
                {recipe.instructions.map((instruction,index)=>(
                    <li key={index}>{instruction}</li>
                ))}
            </ol>
            <p>Created By: {recipe.createdBy?.name || "unknown"}</p>
            <Link to = "/recipes">Back To Recipes</Link>
        </div>
    );
}
export default RecipeDetails;