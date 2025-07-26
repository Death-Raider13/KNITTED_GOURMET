import Link from "next/link"
export default function ShippingInformationPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Shipping Information</h1>
        <p className="mt-4 text-lg text-gray-600">Details on our shipping methods, costs, and delivery times.</p>
      </div>

      <div className="prose max-w-3xl mx-auto">
        <h2>1. Shipping Methods & Carriers</h2>
        <p>
          KNITTED_GOURMET partners with reliable local and national carriers to ensure your orders are delivered safely
          and efficiently. Our primary carriers include:
          <ul>
            <li>[Local Courier Service 1]</li>
            <li>[National Courier Service 2]</li>
            <li>[Other relevant carriers]</li>
          </ul>
          The available shipping methods will be displayed at checkout based on your delivery address and the items in
          your cart.
        </p>

        <h2>2. Shipping Costs</h2>
        <p>
          Shipping costs are calculated based on the weight, dimensions, and destination of your order. You can view the
          exact shipping cost for your order during the checkout process before finalizing your purchase.
        </p>
        <p>
          <strong>Free Shipping:</strong> We may offer free shipping promotions from time to time for orders exceeding a
          certain value or for specific products. Keep an eye on our announcements for such offers!
        </p>

        <h2>3. Delivery Times</h2>
        <p>
          Delivery times vary depending on your location within Nigeria and the chosen shipping method.
          <ul>
            <li>
              <strong>Standard Delivery:</strong> Typically 3-7 business days after dispatch.
            </li>
            <li>
              <strong>Express Delivery:</strong> Available for select areas, typically 1-3 business days after dispatch.
            </li>
          </ul>
          Please note that these are estimated delivery times. Delays may occur due to unforeseen circumstances such as
          public holidays, extreme weather conditions, or logistical issues with the carrier.
        </p>
        <p>
          Orders are typically processed and dispatched within 1-2 business days. You will receive a shipping
          confirmation email with tracking details once your order leaves our facility.
        </p>

        <h2>4. Order Tracking</h2>
        <p>
          Once your order has been shipped, you will receive an email with a tracking number and a link to track your
          package. You can also track your order directly on our <Link href="/orders">My Orders</Link> page by logging
          into your account.
        </p>

        <h2>5. Delivery Attempts & Failed Deliveries</h2>
        <p>
          Our carriers will typically make [Number] attempts to deliver your package. If delivery is unsuccessful after
          these attempts, the package may be held at a local depot for pickup or returned to us. Additional charges may
          apply for re-delivery. Please ensure your delivery address is accurate and complete to avoid delays.
        </p>

        <h2>6. International Shipping</h2>
        <p>
          Currently, KNITTED_GOURMET primarily ships within Nigeria. We are exploring options for international shipping
          in the future. Please check back on this page for updates.
        </p>

        <h2>7. Contact Us</h2>
        <p>
          If you have any questions about your order's shipping status or our shipping policies, please do not hesitate
          to contact our customer support team:
          <br />
          Email: <a href="mailto:shipping@knittedgourmet.com">shipping@knittedgourmet.com</a>
          <br />
          Phone: +234 800 123 4567
        </p>
      </div>
    </div>
  )
}
