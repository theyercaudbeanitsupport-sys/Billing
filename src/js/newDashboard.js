import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import "../css/newDashboard.css";
import Logo from "../image/tyb logo.png";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";
const STORE_CUSTOMER_VALUE = "store";

function getMonthParts(value) {
    if (!value) {
        return { month: "", year: "" };
    }

    const [year, month] = value.split("-");
    return { month: Number(month), year: Number(year) };
}

function NewDashboard() {
    const [resorts, setResorts] = useState([]);
    const [resortError, setResortError] = useState("");

    const [customer, setCustomer] = useState("");
    const [summaryMonth, setSummaryMonth] = useState("");
    const [productsSold, setProductsSold] = useState([]);
    const [loadingSummary, setLoadingSummary] = useState(false);
    const [summaryError, setSummaryError] = useState("");

    const [detailCustomer, setDetailCustomer] = useState("");
    const [detailMonth, setDetailMonth] = useState("");
    const [orderDetails, setOrderDetails] = useState([]);
    const [loadingDetails, setLoadingDetails] = useState(false);
    const [detailsError, setDetailsError] = useState("");

    useEffect(() => {
        const fetchResortCustomers = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/resort-customers`);
                if (!response.ok) {
                    throw new Error("Failed to fetch resort customers");
                }

                setResorts(await response.json());
            } catch (error) {
                console.error("Error fetching resort customers:", error);
                setResortError("Could not load resort customers. Please try again.");
            }
        };

        fetchResortCustomers();
    }, []);

    useEffect(() => {
        if (!customer || !summaryMonth) {
            setProductsSold([]);
            setSummaryError("");
            return undefined;
        }

        const { month, year } = getMonthParts(summaryMonth);
        const endpoint = customer === STORE_CUSTOMER_VALUE
            ? `${API_BASE_URL}/api/store-customers/monthly-sales?month=${month}&year=${year}`
            : `${API_BASE_URL}/api/resort-customers/${encodeURIComponent(customer)}/monthly-orders?month=${month}&year=${year}`;
        const controller = new AbortController();

        const fetchMonthlySummary = async () => {
            setLoadingSummary(true);
            setSummaryError("");

            try {
                const response = await fetch(endpoint, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error("Failed to fetch monthly sales");
                }

                setProductsSold(await response.json());
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Error fetching dashboard summary:", error);
                    setProductsSold([]);
                    setSummaryError("Could not load sales for the selected month.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoadingSummary(false);
                }
            }
        };

        fetchMonthlySummary();
        return () => controller.abort();
    }, [customer, summaryMonth]);

    useEffect(() => {
        if (!detailCustomer || !detailMonth) {
            setOrderDetails([]);
            setDetailsError("");
            return undefined;
        }

        const { month, year } = getMonthParts(detailMonth);
        const endpoint = `${API_BASE_URL}/api/resort-customers/${encodeURIComponent(detailCustomer)}/monthly-order-details?month=${month}&year=${year}`;
        const controller = new AbortController();

        const fetchMonthlyOrderDetails = async () => {
            setLoadingDetails(true);
            setDetailsError("");

            try {
                const response = await fetch(endpoint, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error("Failed to fetch resort order details");
                }

                setOrderDetails(await response.json());
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Error fetching resort order details:", error);
                    setOrderDetails([]);
                    setDetailsError("Could not load resort orders for the selected month.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoadingDetails(false);
                }
            }
        };

        fetchMonthlyOrderDetails();
        return () => controller.abort();
    }, [detailCustomer, detailMonth]);

    const selectedResort = resorts.find(
        (resort) => String(resort.resort_customer_id) === String(customer)
    );
    const selectedDetailResort = resorts.find(
        (resort) => String(resort.resort_customer_id) === String(detailCustomer)
    );
    const summaryTitle = customer === STORE_CUSTOMER_VALUE
        ? "Store Customer"
        : selectedResort?.customer_name;
    const detailTitle = selectedDetailResort?.customer_name;

    const formatDate = (dateValue) => {
        if (!dateValue) return "";
        return new Date(dateValue).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit"
        });
    };

    return (
        <div className="newDashboard">
            <div className="headerContainer">
                <div className="headerTitle">
                    <img src={Logo} alt="The Yercaud Bean logo" />
                    <span>The Yercaud Bean</span>
                </div>
                <div className="headerNav">
                    <Link to="/" className="navigation">Bill</Link>
                    <Link to="/newdashboard" className="navigation">Dashboard</Link>
                    <Link to="/newcourier" className="navigation">Print</Link>
                </div>
            </div>

            <main className="dashboardContent">
                <h1>Dashboard</h1>

                <section className="dashboardSection">
                    <h2>Monthly Sales</h2>
                    <div className="dashboardFilters">
                        <select
                            aria-label="Select customer"
                            value={customer}
                            onChange={(event) => setCustomer(event.target.value)}
                        >
                            <option value="">Select Customer</option>
                            {resorts.map((resort) => (
                                <option
                                    key={resort.resort_customer_id}
                                    value={resort.resort_customer_id}
                                >
                                    {resort.customer_name}
                                </option>
                            ))}
                            <option value={STORE_CUSTOMER_VALUE}>Store Customer</option>
                        </select>
                        <input
                            aria-label="Select sales month"
                            type="month"
                            value={summaryMonth}
                            onChange={(event) => setSummaryMonth(event.target.value)}
                        />
                    </div>

                    {resortError && <p className="dashboardError">{resortError}</p>}

                    {customer && summaryMonth && (
                        <div className="dashboardResults">
                            <h3>{summaryTitle}</h3>
                            <p className="dashboardMonth">{summaryMonth}</p>
                            {loadingSummary && <p>Loading sales...</p>}
                            {summaryError && <p className="dashboardError">{summaryError}</p>}

                            {!loadingSummary && !summaryError && productsSold.length > 0 && (
                                <div className="salesList">
                                    {productsSold.map((product, index) => {
                                        const itemName = product.item_name || product.product_name;
                                        const quantity = Number(product.total_quantity || 0);
                                        const grams = product.pack_size_grams
                                            ? quantity * Number(product.pack_size_grams)
                                            : null;

                                        return (
                                            <div
                                                className="salesListItem"
                                                key={`${itemName}-${product.pack_size_grams || ""}-${product.unit || ""}-${index}`}
                                            >
                                                <span>
                                                    {itemName}
                                                    {product.pack_size_grams
                                                        ? ` (${product.pack_size_grams}g)`
                                                        : ""}
                                                </span>
                                                <strong>
                                                    {grams !== null
                                                        ? `${grams}g`
                                                        : `${quantity}${product.unit ? ` ${product.unit}` : ""}`}
                                                </strong>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {!loadingSummary && !summaryError && productsSold.length === 0 && (
                                <p className="dashboardEmpty">
                                    {customer === STORE_CUSTOMER_VALUE
                                        ? "No store customer orders found for the selected month."
                                        : "No orders found for this resort in the selected month."}
                                </p>
                            )}
                        </div>
                    )}
                </section>

                <section className="dashboardSection">
                    <h2>Resort Order Details</h2>
                    <div className="dashboardFilters">
                        <select
                            aria-label="Select resort"
                            value={detailCustomer}
                            onChange={(event) => setDetailCustomer(event.target.value)}
                        >
                            <option value="">Select Resort</option>
                            {resorts.map((resort) => (
                                <option
                                    key={resort.resort_customer_id}
                                    value={resort.resort_customer_id}
                                >
                                    {resort.customer_name}
                                </option>
                            ))}
                        </select>
                        <input
                            aria-label="Select order details month"
                            type="month"
                            value={detailMonth}
                            onChange={(event) => setDetailMonth(event.target.value)}
                        />
                    </div>

                    {detailCustomer && detailMonth && (
                        <div className="dashboardResults">
                            <h3>{detailTitle}</h3>
                            <p className="dashboardMonth">{detailMonth}</p>
                            {loadingDetails && <p>Loading order details...</p>}
                            {detailsError && <p className="dashboardError">{detailsError}</p>}

                            {!loadingDetails && !detailsError && orderDetails.length > 0 && (
                                <div className="orderDetailsTableWrap">
                                    <table className="orderDetailsTable">
                                        <thead>
                                            <tr>
                                                <th>Date</th>
                                                <th>Particulars</th>
                                                <th>Quantity</th>
                                                <th>Unit Price</th>
                                                <th>Total Price</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orderDetails.flatMap((order) =>
                                                order.items.map((item, itemIndex) => (
                                                    <tr
                                                        key={`${order.order_id}-${item.order_item_id || itemIndex}`}
                                                    >
                                                        <td>{itemIndex === 0 ? formatDate(order.order_date) : ""}</td>
                                                        <td>
                                                            {item.item_name}
                                                            {item.pack_size_grams
                                                                ? ` (${item.pack_size_grams}g)`
                                                                : ""}
                                                        </td>
                                                        <td>{item.quantity_display}</td>
                                                        <td>{Number(item.unit_price).toFixed(2)}</td>
                                                        <td>{Number(item.total_price).toFixed(2)}</td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {!loadingDetails && !detailsError && orderDetails.length === 0 && (
                                <p className="dashboardEmpty">
                                    No orders found for this resort in the selected month.
                                </p>
                            )}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default NewDashboard;
