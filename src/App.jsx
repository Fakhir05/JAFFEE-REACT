// Import React and hooks for state, side effects and persistent references.
import React, { useState, useEffect, useRef } from 'react';
// Import the product data.
import { products } from './products';
// Import reusable menu, cart and order history components.
import { MenuSection, CartItem, HistoryOrder } from './components';

// Convert a category name into a lowercase identifier with hyphens.
const slug = value => value.toLowerCase().replace(/\s+/g, '-');

// Prevent an anchor link from navigating and run its callback instead.
const link = fn => e => {
    e.preventDefault();
    fn();
};

// Smoothly scroll to the product menu.
const scrollMenu = () => document.getElementById('menu12').scrollIntoView({ behavior: 'smooth' });

// Allow only digits and limit the input to the given length.
const digits = max => e => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, max);
};

// Format a test card number into four groups of four digits.
const formatCard = e => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16).match(/.{1,4}/g)?.join('-') || '';
};

// Format the expiry date as MM/YY.
const formatExpiry = e => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 4);
    e.target.value = v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v;
};

// Read saved orders from localStorage; return an empty array if reading fails.
function readOrders() {
    try {
        const data = JSON.parse(localStorage.getItem('orderHistory') || '[]');
        return Array.isArray(data) ? data : [];
    }
    catch {
        return [];
    }
}

// Main component: manages application state and renders the website.
export default function App() {
    // useState: stores the selected product category.
    const [category, setCategory] = useState('');
    // Stores the products currently in the shopping cart.
    const [cart, setCart] = useState([]);
    // Controls whether the cart is visible.
    const [cartOpen, setCartOpen] = useState(false);
    // Controls the mobile navigation menu.
    const [mobile, setMobile] = useState(false);
    // Stores the name of the currently open popup.
    const [modal, setModal] = useState('');
    // Switches between login and registration forms.
    const [register, setRegister] = useState(false);
    // Stores the demo account in memory, not in a real authentication system.
    const [account, setAccount] = useState(null);
    // Stores the selected payment method.
    const [payment, setPayment] = useState('card');
    // Switches between terms and privacy policy.
    const [privacy, setPrivacy] = useState(false);
    // Lazy state initialization: load saved orders when the component starts.
    const [orders, setOrders] = useState(readOrders);
    // Stores the notification message.
    const [toast, setToast] = useState('');
    // useRef: keeps the timeout ID between renders without triggering a render.
    const timer = useRef();
    // reduce(): calculate the total cart price using price multiplied by quantity.
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    // reduce(): calculate the total number of items in the cart.
    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    // Show a notification for three seconds and cancel any previous notification timer.
    function notify(message) {
        clearTimeout(timer.current);
        setToast(message);
        timer.current = setTimeout(() => setToast(''), 3000);
    }

    // Close the currently active popup.
    function closeModal() {
        setModal('');
    }

    // Choose the policy tab and open the policies popup.
    function openPolicy(value) {
        setPrivacy(value);
        setModal('policies');
    }

    // useEffect: listen for Escape to close popups and menus; remove the listener on unmount.
    useEffect(() => {
        const escape = e => {
            if (e.key === 'Escape') {
                setModal('');
                setCartOpen(false);
                setMobile(false);
            }
        };
        window.addEventListener('keydown', escape);
        return () => window.removeEventListener('keydown', escape);
    }, []);

    // useEffect: disable page scrolling while a popup is open and restore it during cleanup.
    useEffect(() => {
        document.body.style.overflow = modal ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [modal]);

    // useEffect: clear the notification timer when the component unmounts.
    useEffect(() => () => clearTimeout(timer.current), []);

    // Update cart state: increase quantity if the product exists, otherwise add a new item.
    function add(product) {
        setCart(old => old.some(i => i.id === product.id) ? old.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) : [...old, { ...product, qty: 1 }]);
        notify('Item added to cart!');
    }

    // map() updates the quantity; filter() removes items with zero or negative quantity.
    function change(id, amount) {
        setCart(old => old.map(i => i.id === id ? { ...i, qty: i.qty + amount } : i).filter(i => i.qty > 0));
    }

    // Handle registration form submission and validate the demo account details.
    function signUp(e) {
        e.preventDefault();
        // FormData reads named fields from the submitted form.
        const f = new FormData(e.currentTarget);
        const username = f.get('reg-user').trim(), password = f.get('reg-pass').trim();
        if (!username || password.length < 6 || !f.get('remember')) {
            notify('Enter a username, password of at least 6 characters and accept terms.');
            return;
        }
        setAccount({ username, password });
        e.currentTarget.reset();
        setRegister(false);
        notify('Registration Successful!');
    }

    // Compare the entered credentials with the account stored in memory.
    function signIn(e) {
        e.preventDefault();
        // FormData reads named fields from the submitted form.
        const f = new FormData(e.currentTarget);
        if (account?.username === f.get('user').trim() && account?.password === f.get('pass').trim()) {
            e.currentTarget.reset();
            closeModal();
            notify('Login Successful!');
        }
        else
            notify('Account Not Found!');
    }

    // Save orders as JSON in localStorage and update React state.
    function saveOrders(next) {
        try {
            localStorage.setItem('orderHistory', JSON.stringify(next));
            setOrders(next);
            return true;
        }
        catch {
            notify('Unable to save order history.');
            return false;
        }
    }

    // Remove saved orders and display a notification.
    function clearHistory() {
        if (!orders.length) {
            notify('History is empty!');
            return;
        }
        if (saveOrders([]))
            notify('History cleared!');
    }

    // Copy the previous order items into the cart, replacing its current contents.
    function repeat(order) {
        setCart(order.items.map(i => ({ ...i })));
        closeModal();
        setCartOpen(true);
        notify('Previous order added to cart!');
    }

    // Validate the checkout form and create a demo order.
    function placeOrder(e) {
        e.preventDefault();
        if (!cart.length) {
            notify('Your cart is empty!');
            return;
        }
        // FormData reads named fields from the submitted form.
        const f = new FormData(e.currentTarget);
        // Validate test card field lengths and expiry date; no real payment is processed.
        if (payment === 'card') {
            const [month, year] = String(f.get('card-expiry')).split('/').map(Number);
            const now = new Date();
            if (String(f.get('card-number')).length !== 19 || String(f.get('card-cvv')).length !== 3 || String(f.get('card-expiry')).length !== 5 || !month || month > 12 || year < now.getFullYear() % 100 || (year === now.getFullYear() % 100 && month < now.getMonth() + 1)) {
                notify('Enter valid test card details.');
                return;
            }
        }
        const now = new Date();
        // Create an order with a new number, date, payment method, copied items and delivery fee.
        const order = { orderNo: Math.max(1000, ...orders.map(o => o.orderNo)) + 1, date: now.toLocaleDateString(), time: now.toLocaleTimeString(), payment: payment === 'card' ? 'Credit Card' : 'Cash On Delivery', items: cart.map(i => ({ ...i })), total: total + 250 };
        // Append the new order to the history; stop if saving fails.
        if (!saveOrders([...orders, order]))
            return;
        e.currentTarget.reset();
        // Clear the cart after a successful order.
        setCart([]);
        setCartOpen(false);
        closeModal();
        notify('Thank you for ordering from JAFFEE! (Demo)');
    }

    // React Fragment: group the website sections without adding an extra HTML element.
    return <>

        {/* Website header and navigation. */}
        <header>

            <nav className="navbar flex between wrapper">
                <div className="logo">
                    <a href="#"><img src="/images/jaffeelogo1.png"/></a>
                </div>

                <ul className="nav-links flex gap-3">
                    <li><a href="#">Home</a></li>
                    <li><a href="#menu12">Menu</a></li>
                    <li><a href="#foot">Contact</a></li>
                    <li><a href="#" className="open-policies" onClick={link(() => openPolicy(false))}>Policies</a></li>
                </ul>

                {/* Cart, order history, scroll-to-top, login and mobile menu controls. */}
                <div className="action flex gap-2">
                    <a href="#" className="cart-icon" onClick={link(() => setCartOpen(true))}>
                        <i className="fa-solid fa-bag-shopping"></i>
                        <span className="cart-value">{count}</span>
                    </a>

                    <a href="#" className="history-icon" onClick={link(() => setModal("history"))}>
                        <i className="fa-solid fa-clock-rotate-left"></i>
                    </a>

                    <a href="#" className="up-icon" onClick={link(() => window.scrollTo({ top: 0, behavior: "smooth" }))}>
                        <i className="fa-solid fa-angle-up"></i>
                    </a>

                    <a href="#" className="btn open-login" onClick={link(() => {
                setModal("login");
                setRegister(false);
            })}>
                        Sign In
                        <i className="fa-solid fa-arrow-right-from-bracket"></i>
                    </a>

                    <a href="#" className="hamburger" onClick={link(() => setMobile(v => !v))}>
                        <i className={`fa-solid ${mobile ? "fa-xmark" : "fa-bars"}`}></i>
                    </a>
                </div>

                {/* Conditional class names show or hide the mobile navigation. */}
                <ul className={`mobile-menu ${mobile ? "mobile-menu-active" : ""}`} onClick={() => setMobile(false)}>
                    <li><a href="#">Home</a></li>
                    <li><a href="#menu12">Menu</a></li>
                    <li><a href="#foot">Contact</a></li>
                    <li><a href="#" className="open-policies" onClick={link(() => openPolicy(false))}>Policies</a></li>
                    <li><a href="#" className="btn open-login" onClick={link(() => {
                setModal("login");
                setRegister(false);
            })}>
                            Sign In
                            <i className="fa-solid fa-arrow-right-from-bracket"></i>
                        </a>
                    </li>
                </ul>

            </nav>

        </header>

        <main>

            <section>
                {/* Hero section with the Order Now link. */}
                <div className="hero-section flex wrapper">
                    <div className="header">

                        <span>JAFFEE</span>

                    </div>

                    <div className="hero-content">
                        <p className="para">Discover the finest coffee blends and experience the perfect cup every time.</p>
                        <a href="#" className="btn order-btn" onClick={link(scrollMenu)}>Order Now</a>
                    </div>

                </div>

            </section>

            <section>
                <div className="wrapper p-top" id="menu12">
                    <div className="menu-header">

                        <p className="menu">Our Menu</p>

                        {/* Event handling: clicking a category updates state and the active button style. */}
                        <div className="category-filter">

                            <button className={`filter-btn ${category === "high-volume" ? "active" : ""}`} onClick={() => setCategory("high-volume")}>
                                High Volume
                            </button>

                            <button className={`filter-btn ${category === "summer-favourites" ? "active" : ""}`} onClick={() => setCategory("summer-favourites")}>
                                Summer Favourites
                            </button>

                            <button className={`filter-btn ${category === "brews-&-teas" ? "active" : ""}`} onClick={() => setCategory("brews-&-teas")}>
                                Brews & Teas
                            </button>

                            <button className={`filter-btn ${category === "artisan-bakery" ? "active" : ""}`} onClick={() => setCategory("artisan-bakery")}>
                                Artisan Bakery
                            </button>

                        </div>

                    </div>
                    {/* filter() selects the category; map() renders MenuSection and passes data and callbacks as props. */}
                    <div id="menu-container">{products.filter(section => slug(section.category) === category).map(section => <MenuSection key={section.category} section={section} add={add}/>)}</div>

                    {/* Conditional CSS class controls cart visibility. */}
                    <div className={`cart ${cartOpen ? "cart-active" : ""}`}>
                        <p className="carlist">Your Cart</p>

                        {/* map() renders a CartItem for each cart product; key identifies each item. */}
                        <div className="cart-list">{cart.map(item => <CartItem key={item.id} item={item} change={change}/>)}</div>

                        {/* Display the calculated cart total. */}
                        <div className="total-cont">
                            <h4>Total:</h4>
                            <h4 className="cart-total">Rs. {total}</h4>
                        </div>

                        {/* Checkout opens only when the cart contains items. */}
                        <div className="btn-cont">
                            <a href="#" className="btn close-btn">Close</a>
                            <a href="#" className="btn checkout-btn" onClick={link(() => cart.length ? (setPayment("card"), setModal("checkout")) : notify("Your cart is empty!"))}>
                                Check Out
                            </a>

                        </div>

                    </div>

                </div>

            </section>

            <section>

                &nbsp;

                <p className="process wrapper">What is Coffee?</p>

                &nbsp;

                {/* Display the automatically playing coffee video. */}
                <div className="cent">
                    <video className="untouchable-video" autoPlay loop muted playsInline>
                        <source src="/images/coffee-video.mp4" type="video/mp4"/>
                    </video>
                </div>

                &nbsp;

                <p className="process wrapper">Delivery Offer</p>

                &nbsp;

                {/* Display the delivery offer banner. */}
                <div className="bann">
                    <img src="/images/Free-delivery.png"/>
                </div>

            </section>

        </main>

        {/* Footer with navigation, categories, policies and contact information. */}
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-logo">
                    <p>JAFFEE</p>
                </div>

                <div className="footer-content">

                    <div className="footer-column">
                        <p className="site">Site Links</p>
                        <ul>
                            <li><a href="#">Home</a></li>
                            <li><a href="#menu12">Menu</a></li>
                            <li><a href="#foot">Contact</a></li>
                            <li><a href="#" className="open-policies" onClick={link(() => openPolicy(false))}>Policies</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <p className="site">Explore Menu</p>

                        <ul>

                            <li>
                                <a href="#" className="footer-category" onClick={link(() => {
                setCategory("high-volume");
                scrollMenu();
            })}>
                                    High Volume
                                </a>
                            </li>

                            <li>
                                <a href="#" className="footer-category" onClick={link(() => {
                setCategory("summer-favourites");
                scrollMenu();
            })}>
                                    Summer Favourites
                                </a>
                            </li>

                            <li>
                                <a href="#" className="footer-category" onClick={link(() => {
                setCategory("brews-&-teas");
                scrollMenu();
            })}>
                                    Brews & Teas
                                </a>
                            </li>

                            <li>
                                <a href="#" className="footer-category" onClick={link(() => {
                setCategory("artisan-bakery");
                scrollMenu();
            })}>
                                    Artisan Bakery
                                </a>
                            </li>

                        </ul>

                    </div>

                    <div className="footer-column" id="policies">
                        <p className="site">Useful Links</p>

                        <ul>
                            <li><a href="#" className="footer-terms" onClick={link(() => openPolicy(false))}>Terms & Conditions</a></li>
                            <li><a href="#" className="footer-privacy" onClick={link(() => openPolicy(true))}>Privacy Policy</a></li>
                        </ul>

                    </div>

                    <div className="footer-column contact" id="foot">

                        <p className="site">Contact Us</p>

                        <p className="jaffize">For Complaints/Suggestions:</p>
                        <p className="jaffize-cont">&phone; 0302 8102529</p>

                        <p className="jaffize">Customer Service Number:</p>
                        <p className="jaffize-cont">&phone; 042 111 222 746</p>

                        <p className="jaffize">To Order:</p>
                        <p className="jaffize-cont">&phone; 042 111 222 746</p>

                        <p className="jaffize-cont">&#9993; info@jaffee.pk</p>

                        <div className="hours">
                            <p className="jaffize">Opening Hours</p>
                            <p className="jaffize-cont">Lahore: 12:00PM - 3:00AM</p>
                        </div>

                    </div>

                </div>

            </div>

        </footer>

        {/* Login popup: conditional classes control visibility; clicking the backdrop closes it. */}
        <div className={`login-overlay ${modal === "login" ? "active" : ""}`} onClick={e => {
                if (e.target === e.currentTarget)
                    closeModal();
            }}>

            <div className="login-wrapper" style={{ height: register ? 610 : 520 }}>

                <span className="close-login" onClick={closeModal}>
                    <i className="fa-solid fa-xmark"></i>
                </span>

                {/* Display a notification inside the login popup. */}
                <div className={`toaster ${modal === "login" && toast ? "toggle" : ""}`}>
                    {toast}
                </div>

                <div className="form-header">

                    <div className="titles">

                        <span className="title-login" style={{ top: register ? "-50%" : "50%", opacity: register ? 0 : 1 }}>
                            Login
                        </span>

                        <span className="title-register" style={{ top: register ? "50%" : "120%", opacity: register ? 1 : 0 }}>
                            Register
                        </span>

                    </div>

                </div>

                {/* Login form: onSubmit calls signIn; inline styles switch form visibility. */}
                <form className="login-form" inert={register ? "" : undefined} onSubmit={signIn} style={{ left: register ? "-50%" : "50%", opacity: register ? 0 : 1 }}>

                    <div className="input-box">

                        <input type="text" name="user" id="user" className="input-field" required/>

                        <label className="label">
                            Username
                        </label>

                        <i className="bx bx-user icon"></i>

                    </div>

                    <div className="input-box">

                        <input type="password" name="pass" id="pass" className="input-field" required/>

                        <label className="label">
                            Password
                        </label>

                        <i className="bx bx-lock-alt icon"></i>

                    </div>

                    <button className="btn-submit" id="SignInBtn">

                        Sign In

                        <i className="bx bx-log-in"></i>

                    </button>

                    <div className="switch-form">

                        Don't have an account?

                        <a href="#" id="registerLink" onClick={link(() => setRegister(true))}>

                            Register

                        </a>

                    </div>

                </form>

                {/* Registration form: onSubmit calls signUp. */}
                <form className="register-form" inert={!register ? "" : undefined} onSubmit={signUp} style={{ left: register ? "50%" : "150%", opacity: register ? 1 : 0 }}>

                    <div className="input-box">

                        <input type="text" name="reg-user" id="reg-user" className="input-field" required/>

                        <label className="label">

                            Username

                        </label>

                        <i className="bx bx-user icon"></i>

                    </div>

                    <div className="input-box">

                        <input type="email" name="email" id="email" className="input-field" required/>

                        <label className="label">

                            Email

                        </label>

                        <i className="bx bx-envelope icon"></i>

                    </div>

                    <div className="input-box">

                        <input type="password" name="reg-pass" id="reg-pass" className="input-field" required/>

                        <label className="label">

                            Password

                        </label>

                        <i className="bx bx-lock-alt icon"></i>

                    </div>

                    <div className="form-cols">

                        <div className="col-1">

                            <input type="checkbox" name="remember" id="remember"/>

                            <label htmlFor="remember">

                                I agree to Terms & Conditions

                            </label>

                        </div>

                    </div>

                    <button className="btn-submit" id="SignUpBtn">

                        Sign Up

                        <i className="bx bx-user-plus"></i>

                    </button>

                    <div className="switch-form">

                        Already have an account?

                        <a href="#" id="loginLink" onClick={link(() => setRegister(false))}>

                            Login

                        </a>

                    </div>

                </form>

            </div>

        </div>

        {/* Checkout popup with customer information, payment and order summary. */}
        <div className={`checkout-overlay ${modal === "checkout" ? "active" : ""}`} onClick={e => {
                if (e.target === e.currentTarget)
                    closeModal();
            }}>

            <div className="checkout-popup">

                <a href="#" className="close-checkout" onClick={link(closeModal)}>
                    <i className="fa-solid fa-xmark"></i>
                </a>

                <div className="checkout-container">

                    <div className="checkout-form-section">

                        {/* Submit the checkout form using the placeOrder function. */}
                        <form id="checkout-form" onSubmit={placeOrder}>

                            <h2>Customer Information</h2>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" id="checkout-email" required pattern={String.raw `^[^\s@]+@[^\s@]+\.[^\s@]+$`} placeholder="example@email.com"/>
                            </div>

                            {/* Collect the customer's delivery address. */}
                            <h2>Shipping Address</h2>

                            <div className="form-row">

                                <div className="form-group">
                                    <label>First Name</label>
                                    <input type="text" id="first-name" required/>
                                </div>

                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input type="text" id="last-name" required/>
                                </div>

                            </div>

                            <div className="form-group">
                                <label>Address</label>
                                <input type="text" id="address" required/>
                            </div>

                            <div className="form-row">

                                <div className="form-group">
                                    <label>City</label>
                                    <input type="text" id="city" required/>
                                </div>

                                <div className="form-group">
                                    <label>Postal Code</label>
                                    <input type="text" name="zip" id="zip" onInput={digits(5)} required maxLength="5" pattern="[0-9]{5}" placeholder="00000"/>
                                </div>

                            </div>

                            <h2>Payment Method</h2>

                            {/* Controlled radio inputs: checked and onChange use the payment state. */}
                            <div className="payment-methods">

                                <label className="radio-label">

                                    <input type="radio" name="payment" value="card" checked={payment === "card"} onChange={() => setPayment("card")}/>

                                    Credit Card

                                </label>

                                <label className="radio-label">

                                    <input type="radio" name="payment" value="cod" checked={payment === "cod"} onChange={() => setPayment("cod")}/>

                                    Cash On Delivery

                                </label>

                            </div>

                            {/* Conditional rendering: show test card fields only for card payment. */}
                            {payment === "card" && <div id="credit-card-info"><p>Demo only. Use test card details; no payment is processed.</p>

                                <div className="form-group">

                                    <label>Name on Card</label>

                                    <input type="text" name="card-name" id="card-name" required/>

                                </div>

                                <div className="form-group">

                                    <label>Card Number</label>

                                    <input type="text" name="card-number" id="card-number" onInput={formatCard} required maxLength="19" placeholder="0000-0000-0000-0000"/>

                                </div>

                                <div className="form-row">

                                    <div className="form-group">

                                        <label>Expiry</label>

                                        <input type="text" name="card-expiry" id="card-expiry" onInput={formatExpiry} required maxLength="5" placeholder="MM/YY"/>

                                    </div>

                                    <div className="form-group">

                                        <label>CVV</label>

                                        <input type="text" name="card-cvv" id="card-cvv" onInput={digits(3)} required maxLength="3" placeholder="000"/>

                                    </div>

                                </div>

                            </div>}
                            {/* Conditional rendering: show the cash-on-delivery message. */}
                            {payment === "cod" && <div id="cod-info">

                                Cash will be collected upon delivery.

                            </div>}

                            <button type="submit" className="submit-btn">

                                Place Order

                            </button>

                        </form>

                    </div>

                    {/* Show the order items, subtotal, delivery charge and final amount. */}
                    <div className="order-summary-section">

                        <h2>Your Order</h2>

                        {/* map() displays each cart item and its calculated price. */}
                        <div id="checkout-cart-items">{cart.map(item => <div className="checkout-cart-item" key={item.id}><div className="flex gap-2"><img src={item.image} alt={item.name}/><div><p>{item.name}</p><small>Qty : {item.qty}</small></div></div><strong>Rs.{item.price * item.qty}</strong></div>)}</div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span id="checkout-subtotal">Rs.{total}</span>
                        </div>

                        <div className="summary-row">
                            <span>Delivery</span>
                            <span>Rs.250</span>
                        </div>

                        <div className="summary-row total-row">
                            <span>Total</span>
                            <span id="checkout-total">Rs.{total + 250}</span>
                        </div>

                    </div>

                </div>

            </div>

        </div>

        {/* Order history popup. */}
        <div className={`history-overlay ${modal === "history" ? "active" : ""}`} onClick={e => {
                if (e.target === e.currentTarget)
                    closeModal();
            }}>

            <div className="history-popup">

                <a href="#" className="close-history" onClick={link(closeModal)}>
                    <i className="fa-solid fa-xmark"></i>
                </a>

                <h2>Order History</h2>

                {/* Ternary rendering: show newest orders first or display an empty history message. */}
                <div id="history-list">{orders.length ? [...orders].reverse().map(order => <HistoryOrder key={order.orderNo} order={order} repeat={repeat}/>) : <p>No orders yet.</p>}</div>

                {/* Clear saved order history when clicked. */}
                <button className="clear-history-btn" onClick={clearHistory}>
                    Clear History
                </button>

            </div>

        </div>

        {/* Policies popup with two selectable tabs. */}
        <div className={`policies-overlay ${modal === "policies" ? "active" : ""}`} onClick={e => {
                if (e.target === e.currentTarget)
                    closeModal();
            }}>

            <div className="policies-popup">

                <a href="#" className="close-policies" onClick={link(closeModal)}>
                    <i className="fa-solid fa-xmark"></i>
                </a>

                <h2>Policies</h2>

                {/* Update privacy state to switch between terms and privacy policy. */}
                <div className="policy-buttons">

                    <button className={`policy-btn ${!privacy ? "active-policy" : ""}`} onClick={() => setPrivacy(false)} id="termsBtn">
                        Terms & Conditions
                    </button>

                    <button className={`policy-btn ${privacy ? "active-policy" : ""}`} onClick={() => setPrivacy(true)} id="privacyBtn">
                        Privacy Policy
                    </button>

                </div>

                <div className="policy-content">
                    {/* Show terms when the privacy state is false. */}
                    <div className="terms-content" style={{ display: privacy ? "none" : "block" }}>

                        <h3>Terms & Conditions</h3>

                        <p>Welcome to JAFFEE. By using our website and placing an order, you agree to the following terms
                            and conditions.</p>

                        <h4>1. Orders</h4>

                        <p>All orders placed through JAFFEE are subject to availability and confirmation. We reserve the
                            right to refuse or cancel any order if necessary.</p>

                        <h4>2. Pricing</h4>

                        <p>All prices are displayed in Pakistani Rupees (PKR). Prices may change without prior notice.</p>

                        <h4>3. Payments</h4>

                        <p>We accept Credit Card and Cash on Delivery (COD). This demonstration does not process online payments.</p>

                        <h4>4. Delivery</h4>

                        <p>Delivery times are estimated and may vary due to weather, traffic, holidays, or other unforeseen
                            circumstances.</p>

                        <h4>5. Cancellations</h4>

                        <p>Orders may only be cancelled before preparation begins. Once preparation starts, cancellation
                            requests may not be accepted.</p>

                        <h4>6. Refunds</h4>

                        <p>If an incorrect or damaged order is delivered, please contact customer support immediately for
                            assistance.</p>

                        <h4>7. User Accounts</h4>

                        <p>You are responsible for maintaining the confidentiality of your account credentials.</p>

                        <h4>8. Intellectual Property</h4>

                        <p>All logos, images, text, and content on this website belong to JAFFEE and may not be copied
                            without permission.</p>

                        <h4>9. Changes</h4>

                        <p>JAFFEE reserves the right to update these Terms & Conditions at any time.</p>

                    </div>
                    {/* Show privacy policy when the privacy state is true. */}
                    <div className="privacy-content" style={{ display: privacy ? "block" : "none" }}>

                        <h3>Privacy Policy</h3>

                        <p>Your privacy is important to JAFFEE. This policy explains how we collect and use your
                            information.</p>

                        <h4>Information We Collect</h4>

                        <p>We may collect your name, email address, delivery address, phone number, and payment information
                            when you place an order.</p>

                        <h4>How We Use Your Information</h4>

                        <p>Your information is used to process orders, improve our services, and communicate with you
                            regarding your purchases.</p>

                        <h4>Payment Security</h4>

                        <p>This demonstration does not process or store card details.
                        </p>

                        <h4>Cookies</h4>

                        <p>Our website may use cookies to improve user experience and remember your preferences.</p>

                        <h4>Third Parties</h4>

                        <p>We do not sell or rent your personal information to third parties.</p>

                        <h4>Data Protection</h4>

                        <p>We use reasonable security measures to protect your personal information against unauthorized
                            access.</p>

                        <h4>Your Rights</h4>

                        <p>You may request access, correction, or deletion of your personal information by contacting JAFFEE
                            support.</p>

                        <h4>Policy Updates</h4>

                        <p>This Privacy Policy may be updated periodically. Continued use of the website means you accept
                            any changes.</p>

                    </div>
                </div>
            </div>
        </div>

        {/* Display notifications outside the login popup. */}
        <div className={`checkout-toast ${toast && modal !== "login" ? "show" : ""}`}>
            {toast}
        </div>

        </>;
}
