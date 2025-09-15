import React, { useEffect, useState } from "react";

export default function Posts() {
    const [posts, setPosts] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((r) => r.json())
            .then((data) => setPosts(data))
            .catch((err) => console.error(err));
    }, []);

    // If showAll is false, only show first 3 posts
    const displayedPosts = showAll ? posts : posts.slice(0, 3);

    return (
        <div className="container mt-4">
            {/* Title */}
            <h2 className="text-center mb-4 page-title">Blogs</h2>

            <div className="row">
                {displayedPosts.map((post, i) => (
                    <div key={post.id} className="col-12 col-md-6 col-lg-4 mb-4">
                        <div className="card h-100 custom-card">
                            {/* Image */}
                            <img
                                src={`https://picsum.photos/600/400?random=${i + 1}`}
                                className="card-img-top"
                                alt={`Post ${i + 1}`}
                            />
                            <div className="card-body">
                                <h5 className="card-title text-truncate">{post.title}</h5>
                                <p className="card-text">{post.body}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Show More button */}
            <div className="text-center mt-3">
                {!showAll && posts.length > 3 && (
                    <button
                        className="btn btn-primary px-4"
                        onClick={() => setShowAll(true)}
                    >
                        View All
                    </button>
                )}
            </div>
        </div>
    );
}
