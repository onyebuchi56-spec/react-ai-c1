function LikeButton() {
    const likePost = () => alert("You liked this post!");
    return (
        <div className="flex flex-col gap-3">
            <h2 className="font-bold text-3xl capitalize">My first event handling task</h2>
            <button className="bg-amber-300 cursor-pointer self-start py-2.5 px-8 font-extrabold" onClick={likePost}>
                Like
            </button>
        </div>
    )
}

export default LikeButton;