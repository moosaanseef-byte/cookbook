import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page">
            <div className="home-content">
                <span className="home-eyebrow">Fresh ideas every day</span>
                <h1>Welcome to CookBook</h1>
                <p>Discover delicious recipes and share your favorite cooking ideas.</p>

                <div className="home-actions">
                    <Link className="primary-action" to="/recipes">Explore Recipes</Link>
                    <Link className="secondary-action" to="/login">Login</Link>
                    <Link className="secondary-action" to="/register">Register</Link>
                </div>
            </div>

            <div className="food-gallery" aria-label="Featured dishes">
                <div className="orbit orbit-one" aria-hidden="true"></div>
                <div className="orbit orbit-two" aria-hidden="true"></div>

                <div className="food-card food-card-main">
                    <img src="/dish-bowl.jpg" alt="Fresh vegetable bowl" />
                    <span>Healthy bowl</span>
                </div>
                <div className="food-card food-card-left">
                    <img src="/dish-pizza.jpg" alt="Freshly baked pizza" />
                </div>
                <div className="food-card food-card-right">
                    <img src="/dish-pasta.jpg" alt="Pasta with vegetables" />
                </div>
            </div>
        </div>
    );

}
export default Home;