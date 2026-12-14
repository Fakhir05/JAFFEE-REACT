import React from 'react';


// MenuSection component displays products of the selected category.
// section and add are props received from App.jsx.

export function MenuSection({ section, add }) {
    return (
        <div
            className="menu-category"
            style={{ animation: 'fadeCategory .4s ease' }}
        >
            <div className="menu1 text-center gap-2">

                {/* map() displays every product in the category */}

                {section.items.map(item => (
                    <div className="item11" key={item.id}>

                        {/* Display product image */}

                        <div className="item11-image">
                            <img src={item.image} alt={item.name} />
                        </div>

                        {/* Display product name and price */}

                        <p>{item.name}</p>
                        <p>Rs.{item.price}</p>

                        {/* Event handling: add product to cart */}

                        <a
                            className="btn add-cart"
                            href="#"
                            onClick={e => {
                                e.preventDefault();
                                add(item);
                            }}
                        >
                            Add to cart
                        </a>

                    </div>
                ))}

            </div>

            <br />

        </div>
    );
}


// CartItem component displays an individual cart product.
// item and change are props received from App.jsx.

export function CartItem({ item, change }) {
    return (
        <div className="item">

            {/* Display cart product image */}

            <div className="img-cont">
                <img src={item.image} alt={item.name} />
            </div>

            {/* Display product name and calculate its total price */}

            <div>
                <p>{item.name}</p>
                <h4>Rs.{item.price * item.qty}</h4>
            </div>

            <div className="flex">

                {/* Decrease product quantity by 1 */}

                <a
                    href="#"
                    aria-label="Decrease quantity"
                    className="quantity-btn minus"
                    onClick={e => {
                        e.preventDefault();
                        change(item.id, -1);
                    }}
                >
                    <i className="fa-solid fa-minus" />
                </a>

                {/* Display current product quantity */}

                <h4 className="quantity-value">
                    {item.qty}
                </h4>

                {/* Increase product quantity by 1 */}

                <a
                    href="#"
                    aria-label="Increase quantity"
                    className="quantity-btn plus"
                    onClick={e => {
                        e.preventDefault();
                        change(item.id, 1);
                    }}
                >
                    <i className="fa-solid fa-plus" />
                </a>

            </div>

        </div>
    );
}


// HistoryOrder component displays a previously placed order.
// order and repeat are props received from App.jsx.

export function HistoryOrder({ order, repeat }) {
    return (
        <div className="history-order">

            {/* Display unique order number */}

            <h3>Order #{order.orderNo}</h3>

            {/* Display order date */}

            <p>
                <strong>Date:</strong> {order.date}
            </p>

            {/* Display order time */}

            <p>
                <strong>Time:</strong> {order.time}
            </p>

            {/* Display selected payment method */}

            <p>
                <strong>Payment:</strong> {order.payment}
            </p>

            <hr />

            {/* map() displays all products in the previous order */}

            {order.items.map(item => (
                <div className="history-item" key={item.id}>

                    {/* Display product name and quantity */}

                    <span>
                        {item.name} × {item.qty}
                    </span>

                    {/* Calculate product price based on quantity */}

                    <span>
                        Rs.{item.price * item.qty}
                    </span>

                </div>
            ))}

            <hr />

            {/* Display total order amount */}

            <h4>Total : Rs.{order.total}</h4>

            {/* Inline CSS styling */}

            <div
                style={{
                    marginTop: 15,
                    display: 'flex',
                    gap: 10
                }}
            >

                {/* Add previous order products back to the cart */}

                <button
                    className="btn repeat-order"
                    onClick={() => repeat(order)}
                >
                    Repeat Order
                </button>

            </div>

        </div>
    );
}