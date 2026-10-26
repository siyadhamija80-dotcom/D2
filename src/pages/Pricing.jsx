
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//     doc,
//     getDoc,
//     updateDoc
// } from "firebase/firestore";

// import { db } from "../firebase";
// import { useAuth } from "../context/AuthContext";

// function Pricing() {
//     const { user, plan, refreshPlan } = useAuth();
//     const navigate = useNavigate();

//     const [showModal, setShowModal] = useState(false);

//     // Demo payment form fields
//     const [cardholderName, setCardholderName] = useState("");
//     const [cardNumber, setCardNumber] = useState("");
//     const [expiryDate, setExpiryDate] = useState("");
//     const [cvv, setCvv] = useState("");

//     // Form status
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     // Open upgrade modal
//     const handleUpgrade = () => {
//         if (!user) {
//             alert("Please log in before upgrading your plan.");
//             navigate("/login");
//             return;
//         }

//         if (plan === "Paid") {
//             alert("You are already using the Paid plan.");
//             return;
//         }

//         setError("");
//         setShowModal(true);
//     };

//     // Validate payment details
//     const validatePayment = () => {
//         if (!cardholderName.trim()) {
//             return "Please enter the cardholder name.";
//         }

//         const cleanCardNumber = cardNumber.replace(/\s/g, "");

//         if (!/^\d{16}$/.test(cleanCardNumber)) {
//             return "Please enter a valid 16-digit card number.";
//         }

//         // Check MM/YY format
//         if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
//             return "Please enter expiry date in MM/YY format.";
//         }

//         // Check whether the card has expired
//         const [month, year] = expiryDate.split("/");

//         const expiryMonth = Number(month);
//         const expiryYear = 2000 + Number(year);

//         const now = new Date();
//         const currentYear = now.getFullYear();
//         const currentMonth = now.getMonth() + 1;

//         if (
//             expiryYear < currentYear ||
//             (expiryYear === currentYear && expiryMonth < currentMonth)
//         ) {
//             return "Your card has expired.";
//         }

//         if (!/^\d{3,4}$/.test(cvv)) {
//             return "Please enter a valid 3 or 4-digit CVV.";
//         }

//         return "";
//     };

//     // Handle demo upgrade
//     const handlePayment = async (event) => {
//         event.preventDefault();
//         setError("");

//         if (!user) {
//             setError("Please log in before upgrading.");
//             return;
//         }

//         if (plan === "Paid") {
//             setError("You already have the Paid plan.");
//             return;
//         }

//         const validationError = validatePayment();

//         if (validationError) {
//             setError(validationError);
//             return;
//         }

//         setLoading(true);

//         try {
//             // Find the signed-in user's Firestore document
//             const userRef = doc(db, "users", user.uid);
//             const userSnapshot = await getDoc(userRef);

//             if (!userSnapshot.exists()) {
//                 throw new Error(
//                     "Your user profile was not found in Firestore. Please check your account setup."
//                 );
//             }

//             // Demo only: update the subscription plan.
//             // Never store card number, expiry date or CVV.
//             await updateDoc(userRef, {
//                 plan: "Paid"
//             });

//             // Refresh the plan displayed by AuthContext
//             await refreshPlan();

//             // Close the modal
//             setShowModal(false);

//             // Clear payment fields
//             setCardholderName("");
//             setCardNumber("");
//             setExpiryDate("");
//             setCvv("");

//             alert("Your plan has been upgraded to Paid successfully!");

//         } catch (err) {
//             console.error("Upgrade error:", err);

//             if (err.code === "permission-denied") {
//                 setError(
//                     "Firestore permission denied. Please check your Firestore security rules."
//                 );
//             } else if (err.code === "not-found") {
//                 setError(
//                     "Your user profile was not found in Firestore."
//                 );
//             } else {
//                 setError(
//                     err.message || "Unable to upgrade your plan. Please try again."
//                 );
//             }

//         } finally {
//             setLoading(false);
//         }
//     };

//     // Close modal
//     const handleCancel = () => {
//         if (loading) return;

//         setShowModal(false);
//         setError("");
//         setCardholderName("");
//         setCardNumber("");
//         setExpiryDate("");
//         setCvv("");
//     };

//     return (
//         <div className="pricing-container">

//             <h1>Choose Your Plan</h1>

//             <p>Select the plan that suits your needs.</p>

//             <div className="pricing-cards">

//                 {/* Free Plan */}
//                 <div className="pricing-card">

//                     <h2>Free Plan</h2>

//                     <h3>₹0 / month</h3>

//                     <ul>
//                         <li>Access to basic features</li>
//                         <li>Browse available posts</li>
//                         <li>View tutorials</li>
//                         <li>Create posts</li>
//                     </ul>

//                     <button type="button" disabled>
//                         {user && plan === "Free"
//                             ? "Your Current Plan"
//                             : "Free Plan"}
//                     </button>

//                 </div>

//                 {/* Paid Plan */}
//                 <div className="pricing-card">

//                     <h2>Paid Plan</h2>

//                     <h3>₹499 / month</h3>

//                     <ul>
//                         <li>All Free Plan features</li>
//                         <li>Access to premium resources</li>
//                         <li>Advanced learning resources</li>
//                         <li>Priority support</li>
//                     </ul>

//                     <button
//                         type="button"
//                         onClick={handleUpgrade}
//                         disabled={Boolean(user && plan === "Paid")}
//                     >
//                         {plan === "Paid"
//                             ? "Already Upgraded"
//                             : "Upgrade Plan"}
//                     </button>

//                 </div>

//             </div>

//             {/* Upgrade Payment Modal */}
//             {showModal && (
//                 <div className="upgrade-modal">

//                     <div className="upgrade-modal-content">

//                         <h2>Upgrade to Paid Plan</h2>

//                         <p>Complete the demo payment form below.</p>

//                         <p>
//                             <strong>Amount: ₹499 / month</strong>
//                         </p>

//                         <form onSubmit={handlePayment}>

//                             {/* Cardholder Name */}
//                             <label htmlFor="cardholderName">
//                                 Cardholder Name
//                             </label>

//                             <input
//                                 id="cardholderName"
//                                 type="text"
//                                 value={cardholderName}
//                                 onChange={(event) =>
//                                     setCardholderName(event.target.value)
//                                 }
//                                 placeholder="Enter cardholder name"
//                                 autoComplete="off"
//                                 required
//                             />

//                             {/* Card Number */}
//                             <label htmlFor="cardNumber">
//                                 Card Number
//                             </label>

//                             <input
//                                 id="cardNumber"
//                                 type="text"
//                                 value={cardNumber}
//                                 onChange={(event) =>
//                                     setCardNumber(
//                                         event.target.value
//                                             .replace(/\D/g, "")
//                                             .slice(0, 16)
//                                     )
//                                 }
//                                 placeholder="16-digit demo card number"
//                                 inputMode="numeric"
//                                 autoComplete="off"
//                                 maxLength={16}
//                                 required
//                             />

//                             {/* Expiry Date */}
//                             <label htmlFor="expiryDate">
//                                 Expiry Date (MM/YY)
//                             </label>

//                             <input
//                                 id="expiryDate"
//                                 type="text"
//                                 value={expiryDate}
//                                 onChange={(event) =>
//                                     setExpiryDate(
//                                         event.target.value
//                                             .replace(/\D/g, "")
//                                             .slice(0, 4)
//                                             .replace(
//                                                 /^(\d{2})(\d)/,
//                                                 "$1/$2"
//                                             )
//                                     )
//                                 }
//                                 placeholder="MM/YY"
//                                 autoComplete="off"
//                                 maxLength={5}
//                                 required
//                             />

//                             {/* CVV */}
//                             <label htmlFor="cvv">
//                                 CVV
//                             </label>

//                             <input
//                                 id="cvv"
//                                 type="password"
//                                 value={cvv}
//                                 onChange={(event) =>
//                                     setCvv(
//                                         event.target.value
//                                             .replace(/\D/g, "")
//                                             .slice(0, 4)
//                                     )
//                                 }
//                                 placeholder="3 or 4 digits"
//                                 inputMode="numeric"
//                                 autoComplete="off"
//                                 maxLength={4}
//                                 required
//                             />

//                             {/* Error Message */}
//                             {error && (
//                                 <p
//                                     className="payment-error"
//                                     role="alert"
//                                 >
//                                     {error}
//                                 </p>
//                             )}

//                             {/* Confirm Upgrade */}
//                             <button
//                                 type="submit"
//                                 disabled={loading}
//                             >
//                                 {loading
//                                     ? "Processing..."
//                                     : "Confirm Upgrade"}
//                             </button>

//                             {/* Cancel */}
//                             <button
//                                 type="button"
//                                 onClick={handleCancel}
//                                 disabled={loading}
//                             >
//                                 Cancel
//                             </button>

//                         </form>

//                     </div>

//                 </div>
//             )}

//         </div>
//     );
// }

// export default Pricing;





import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    doc,
    getDoc,
    updateDoc
} from "firebase/firestore";

import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

function Pricing() {
    const { user, plan, refreshPlan } = useAuth();
    const navigate = useNavigate();

    const [showModal, setShowModal] = useState(false);

    // Demo payment form fields
    const [cardholderName, setCardholderName] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [expiryDate, setExpiryDate] = useState("");
    const [cvv, setCvv] = useState("");

    // Form status
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Open upgrade modal
    const handleUpgrade = () => {
        if (!user) {
            alert("Please log in before upgrading your plan.");
            navigate("/login");
            return;
        }

        if (plan === "Paid") {
            alert("You are already using the Paid plan.");
            return;
        }

        setError("");
        setShowModal(true);
    };

    // Validate payment details
    const validatePayment = () => {
        if (!cardholderName.trim()) {
            return "Please enter the cardholder name.";
        }

        const cleanCardNumber = cardNumber.replace(/\s/g, "");

        if (!/^\d{16}$/.test(cleanCardNumber)) {
            return "Please enter a valid 16-digit card number.";
        }

        // Check MM/YY format
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
            return "Please enter expiry date in MM/YY format.";
        }

        // Check whether the card has expired
        const [month, year] = expiryDate.split("/");

        const expiryMonth = Number(month);
        const expiryYear = 2000 + Number(year);

        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;

        if (
            expiryYear < currentYear ||
            (expiryYear === currentYear && expiryMonth < currentMonth)
        ) {
            return "Your card has expired.";
        }

        if (!/^\d{3,4}$/.test(cvv)) {
            return "Please enter a valid 3 or 4-digit CVV.";
        }

        return "";
    };

    // Handle demo upgrade
    const handlePayment = async (event) => {
        event.preventDefault();
        setError("");

        if (!user) {
            setError("Please log in before upgrading.");
            return;
        }

        if (plan === "Paid") {
            setError("You already have the Paid plan.");
            return;
        }

        const validationError = validatePayment();

        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            // Find the signed-in user's Firestore document
            const userRef = doc(db, "users", user.uid);
            const userSnapshot = await getDoc(userRef);

            if (!userSnapshot.exists()) {
                throw new Error(
                    "Your user profile was not found in Firestore. Please check your account setup."
                );
            }

            // Demo only: update the subscription plan.
            // Never store card number, expiry date or CVV.
            await updateDoc(userRef, {
                plan: "Paid"
            });

            // Refresh the plan displayed by AuthContext
            await refreshPlan();

            // Close the modal
            setShowModal(false);

            // Clear payment fields
            setCardholderName("");
            setCardNumber("");
            setExpiryDate("");
            setCvv("");

            alert("Your plan has been upgraded to Paid successfully!");

        } catch (err) {
            console.error("Upgrade error:", err);

            if (err.code === "permission-denied") {
                setError(
                    "Firestore permission denied. Please check your Firestore security rules."
                );
            } else if (err.code === "not-found") {
                setError(
                    "Your user profile was not found in Firestore."
                );
            } else {
                setError(
                    err.message || "Unable to upgrade your plan. Please try again."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    // Close modal
    const handleCancel = () => {
        if (loading) return;

        setShowModal(false);
        setError("");
        setCardholderName("");
        setCardNumber("");
        setExpiryDate("");
        setCvv("");
    };

    return (
        <div className="pricing-container">

            <h1>Choose Your Plan</h1>

            <p>Select the plan that suits your needs.</p>

            <div className="pricing-cards">

                {/* Free Plan */}
                <div className="pricing-card">

                    <h2>Free Plan</h2>

                    <h3>₹0 / month</h3>
                    <p className="usd-price">$0 USD / month</p>

                    <ul>
                        <li>Access to basic features</li>
                        <li>Browse available posts</li>
                        <li>View tutorials</li>
                        <li>Create posts</li>
                    </ul>

                    <button type="button" disabled>
                        {user && plan === "Free"
                            ? "Your Current Plan"
                            : "Free Plan"}
                    </button>

                </div>

                {/* Paid Plan */}
                <div className="pricing-card">

                    <h2>Paid Plan</h2>

                    <h3>₹499 / month</h3>
                    <p className="usd-price">$5.99 USD / month</p>

                    <ul>
                        <li>All Free Plan features</li>
                        <li>Access to premium resources</li>
                        <li>Advanced learning resources</li>
                        <li>Priority support</li>
                    </ul>

                    <button
                        type="button"
                        onClick={handleUpgrade}
                        disabled={Boolean(user && plan === "Paid")}
                    >
                        {plan === "Paid"
                            ? "Already Upgraded"
                            : "Upgrade Plan"}
                    </button>

                </div>

            </div>

            {/* Upgrade Payment Modal */}
            {showModal && (
                <div className="upgrade-modal">

                    <div className="upgrade-modal-content">

                        <h2>Upgrade to Paid Plan</h2>

                        <p>Complete the demo payment form below.</p>

                        <p>
                            <strong>
                                Amount: ₹499 / $5.99 USD per month
                            </strong>
                        </p>

                        <form onSubmit={handlePayment}>

                            {/* Cardholder Name */}
                            <label htmlFor="cardholderName">
                                Cardholder Name
                            </label>

                            <input
                                id="cardholderName"
                                type="text"
                                value={cardholderName}
                                onChange={(event) =>
                                    setCardholderName(event.target.value)
                                }
                                placeholder="Enter cardholder name"
                                autoComplete="off"
                                required
                            />

                            {/* Card Number */}
                            <label htmlFor="cardNumber">
                                Card Number
                            </label>

                            <input
                                id="cardNumber"
                                type="text"
                                value={cardNumber}
                                onChange={(event) =>
                                    setCardNumber(
                                        event.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 16)
                                    )
                                }
                                placeholder="16-digit demo card number"
                                inputMode="numeric"
                                autoComplete="off"
                                maxLength={16}
                                required
                            />

                            {/* Expiry Date */}
                            <label htmlFor="expiryDate">
                                Expiry Date (MM/YY)
                            </label>

                            <input
                                id="expiryDate"
                                type="text"
                                value={expiryDate}
                                onChange={(event) =>
                                    setExpiryDate(
                                        event.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 4)
                                            .replace(
                                                /^(\d{2})(\d)/,
                                                "$1/$2"
                                            )
                                    )
                                }
                                placeholder="MM/YY"
                                autoComplete="off"
                                maxLength={5}
                                required
                            />

                            {/* CVV */}
                            <label htmlFor="cvv">
                                CVV
                            </label>

                            <input
                                id="cvv"
                                type="password"
                                value={cvv}
                                onChange={(event) =>
                                    setCvv(
                                        event.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 4)
                                    )
                                }
                                placeholder="3 or 4 digits"
                                inputMode="numeric"
                                autoComplete="off"
                                maxLength={4}
                                required
                            />

                            {/* Error Message */}
                            {error && (
                                <p
                                    className="payment-error"
                                    role="alert"
                                >
                                    {error}
                                </p>
                            )}

                            {/* Confirm Upgrade */}
                            <button
                                type="submit"
                                disabled={loading}
                            >
                                {loading
                                    ? "Processing..."
                                    : "Confirm Upgrade"}
                            </button>

                            {/* Cancel */}
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={loading}
                            >
                                Cancel
                            </button>

                        </form>

                        <small>
                            Demo only. No real payment will be processed.
                        </small>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Pricing;
