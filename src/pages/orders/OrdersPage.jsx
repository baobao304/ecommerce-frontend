import dayjs from "dayjs";
import axios, { Axios } from "axios";
import { useState, useEffect, Fragment } from "react";
import "./OrdersPage.css";
import { Header } from "../../components/Header";
import BuyAgainIcon from "../../assets/images/icons/buy-again.png";
import { formatMoney } from "../../utils/money";

export function OrdersPage({ cart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("/api/orders?expand=products").then((response) => {
      setOrders(response.data);
    });
  }, []);

  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />{" "}
      <Header cart={cart} />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">
                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>
                        {dayjs(order.orderTimeMs).format("MMMM D, YYYY")}
                      </div>
                    </div>
                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>{formatMoney(order.totalPriceCents / 100)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{order.id}</div>
                  </div>
                </div>

                <div className="order-details-grid">
                  {order.products.map((orderProduct) => {
                    const addToCart = async () => {
                      axios.post("/api/cart-items", {
                        productId: orderProduct.product.id,
                        quantity: 1,
                      });
                    };
                    return (
                      <Fragment key={orderProduct.id}>
                        <div className="product-image-container">
                          <img src={orderProduct.image} />
                        </div>

                        <div className="product-details">
                          <div className="product-name">
                            {orderProduct.name}
                          </div>
                          <div className="product-delivery-date">
                            Arriving on:{" "}
                            {dayjs(orderProduct.estimatedDeliveryTimeMs).format(
                              "MMMM D, YYYY",
                            )}
                          </div>
                          <div className="product-quantity">
                            Quantity: {orderProduct.quantity}
                          </div>
                          <button className="buy-again-button button-primary">
                            <img
                              className="buy-again-icon"
                              src={BuyAgainIcon}
                            />
                            <span
                              className="buy-again-message"
                              onClick={addToCart}
                            >
                              Add to Cart
                            </span>
                          </button>
                        </div>

                        <div className="product-actions">
                          <a
                            href={`/tracking/${order.id}/${orderProduct.product.id}`}
                          >
                            <button className="track-package-button button-secondary">
                              Track package
                            </button>
                          </a>
                        </div>
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
