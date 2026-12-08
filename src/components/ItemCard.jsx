import { Link } from "react-router-dom"

const ItemCard = ({ id, title, description, price, highestBid, bidCount, username, imageUrl }) => {
    return (
        <Link to={`/item/${id}`}>
            <div className="item-card">
                <img src={imageUrl || null} className="item-image" alt={title} />
                <div className="item-content">
                    <span className="status-badge status-active">Активное</span>
                    <h3 className="item-title">{title}</h3>
                    <p className="item-description">{description}</p>
                    <div className="item-footer">
                        <div>
                            <div className="item-price">{price} Р</div>
                            <div className="bid-info">
                                {highestBid ?? price} P
                                <span className="bid-count">{bidCount}</span>
                            </div>
                        </div>
                        <div className="item-meta">
                            <span className="item-seller">Продавец: {username}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default ItemCard