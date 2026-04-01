import nodemailer from 'nodemailer';

// Create email transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

// Send order confirmation to customer
export const sendOrderConfirmation = async (order) => {
    const transporter = createTransporter();

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: order.customerInfo.email,
        subject: `Order Confirmation - ${order.orderNumber}`,
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #fef3c7 0%, #fce7f3 50%, #e0e7ff 100%);">
        <h1 style="color: #ec4899; text-align: center; font-size: 32px;">✨ Eterna Jewelry</h1>
        <div style="background: white; padding: 30px; border-radius: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 20px;">
          <h2 style="color: #334155;">Thank you for your order! 💎</h2>
          <p style="color: #64748b; font-size: 16px;">Your custom jewelry is being prepared with care.</p>
          
          <div style="background: #fef3c7; padding: 20px; border-radius: 12px; margin: 20px 0;">
            <h3 style="color: #ec4899; margin-top: 0;">Order Details</h3>
            <p style="margin: 8px 0;"><strong>Order Number:</strong> ${order.orderNumber}</p>
            <p style="margin: 8px 0;"><strong>Status:</strong> ${order.status}</p>
            <p style="margin: 8px 0;"><strong>Jewelry:</strong> ${order.jewelry.description}</p>
            <p style="margin: 8px 0;"><strong>Material:</strong> ${order.jewelry.material}</p>
            <p style="margin: 8px 0;"><strong>Size:</strong> ${order.jewelry.size}</p>
          </div>
          
          <div style="background: #fce7f3; padding: 20px; border-radius: 12px; margin: 20px 0;">
            <h3 style="color: #ec4899; margin-top: 0;">Payment Information</h3>
            <p style="margin: 8px 0;"><strong>Total Amount:</strong> ${order.payment.totalAmount} PKR</p>
            <p style="margin: 8px 0;"><strong>Advance Payment (20%):</strong> ${order.payment.advanceAmount} PKR</p>
            <p style="margin: 8px 0; color: #059669;"><strong>Status:</strong> Payment screenshot received, under verification</p>
          </div>
          
          <div style="background: #e0e7ff; padding: 20px; border-radius: 12px; margin: 20px 0;">
            <h3 style="color: #ec4899; margin-top: 0;">Delivery Information</h3>
            <p style="margin: 8px 0;"><strong>Name:</strong> ${order.customerInfo.fullName}</p>
            <p style="margin: 8px 0;"><strong>Phone:</strong> ${order.customerInfo.phone}</p>
            <p style="margin: 8px 0;"><strong>Address:</strong> ${order.customerInfo.address}</p>
            <p style="margin: 8px 0;"><strong>City:</strong> ${order.customerInfo.city}</p>
            ${order.customerInfo.specialInstructions ? `<p style="margin: 8px 0;"><strong>Special Instructions:</strong> ${order.customerInfo.specialInstructions}</p>` : ''}
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #e5e7eb;">
            <p style="color: #64748b; margin-bottom: 10px;">Track your order status:</p>
            <a href="${process.env.FRONTEND_URL}/track?order=${order.orderNumber}" 
               style="display: inline-block; background: linear-gradient(to right, #ec4899, #f472b6); color: white; padding: 12px 32px; border-radius: 24px; text-decoration: none; font-weight: bold;">
              Track Order
            </a>
          </div>
          
          <p style="color: #94a3b8; text-align: center; margin-top: 30px; font-size: 14px;">
            We'll notify you via email when your order status changes.
          </p>
        </div>
        <p style="text-align: center; color: #94a3b8; margin-top: 20px; font-size: 12px;">
          © ${new Date().getFullYear()} Eterna Jewelry. All Rights Reserved.
        </p>
      </div>
    `
    };

    await transporter.sendMail(mailOptions);
};

// Send admin notification
export const sendAdminNotification = async (order) => {
    const transporter = createTransporter();

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER, // Send to admin email
        subject: `🔔 New Order Received - ${order.orderNumber}`,
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #ec4899;">New Order Received! 🎉</h1>
        <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin: 20px 0;">
          <h3>Order #${order.orderNumber}</h3>
          <p><strong>Customer:</strong> ${order.customerInfo.fullName}</p>
          <p><strong>Phone:</strong> ${order.customerInfo.phone}</p>
          <p><strong>Email:</strong> ${order.customerInfo.email}</p>
          <p><strong>City:</strong> ${order.customerInfo.city}</p>
          <p><strong>Address:</strong> ${order.customerInfo.address}</p>
          ${order.customerInfo.specialInstructions ? `<p><strong>Special Instructions:</strong> ${order.customerInfo.specialInstructions}</p>` : ''}
        </div>
        <div style="background: #fef3c7; padding: 20px; border-radius: 12px; margin: 20px 0;">
          <h3>Jewelry Details</h3>
          <p><strong>Description:</strong> ${order.jewelry.description}</p>
          <p><strong>Type:</strong> ${order.jewelry.jewelryType}</p>
          <p><strong>Material:</strong> ${order.jewelry.material}</p>
          <p><strong>Size:</strong> ${order.jewelry.size}</p>
          <p><strong>Price:</strong> ${order.payment.totalAmount} PKR</p>
        </div>
        <div style="background: #fce7f3; padding: 20px; border-radius: 12px; margin: 20px 0;">
          <h3>Payment</h3>
          <p><strong>Advance (20%):</strong> ${order.payment.advanceAmount} PKR</p>
          <p><strong>Payment Screenshot:</strong> 
            ${order.payment.screenshotUrl ? `<a href="${order.payment.screenshotUrl}">View Screenshot</a>` : 'Not uploaded'}
          </p>
          <p style="color: #dc2626;"><strong>Action Required:</strong> Verify payment screenshot</p>
        </div>
        <div style="text-align: center; margin-top: 30px;">
          <a href="${process.env.FRONTEND_URL}/admin" 
             style="display: inline-block; background: #ec4899; color: white; padding: 12px 32px; border-radius: 24px; text-decoration: none; font-weight: bold;">
            View in Admin Panel
          </a>
        </div>
      </div>
    `
    };

    await transporter.sendMail(mailOptions);
};

// Send status update notification
export const sendStatusUpdate = async (order, previousStatus) => {
    const transporter = createTransporter();

    const statusMessages = {
        'Payment Confirmed': 'Your payment has been verified! 💰',
        'In Production': 'Your jewelry is now being crafted! 🔨',
        'Shipped': 'Your order has been shipped! 📦',
        'Delivered': 'Your order has been delivered! 🎉'
    };

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: order.customerInfo.email,
        subject: `Order Status Update - ${order.orderNumber}`,
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #fef3c7 0%, #fce7f3 50%, #e0e7ff 100%);">
        <h1 style="color: #ec4899; text-align: center;">✨ Order Update</h1>
        <div style="background: white; padding: 30px; border-radius: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 20px;">
          <h2 style="color: #059669;">${statusMessages[order.status] || 'Order status updated'}</h2>
          <p style="color: #64748b; font-size: 16px;">Order #${order.orderNumber}</p>
          
          <div style="background: #f0fdf4; padding: 20px; border-radius: 12px; margin: 20px 0; border-left: 4px solid #059669;">
            <p style="margin: 8px 0;"><strong>Previous Status:</strong> ${previousStatus}</p>
            <p style="margin: 8px 0;"><strong>Current Status:</strong> ${order.status}</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="${process.env.FRONTEND_URL}/track?order=${order.orderNumber}" 
               style="display: inline-block; background: linear-gradient(to right, #ec4899, #f472b6); color: white; padding: 12px 32px; border-radius: 24px; text-decoration: none; font-weight: bold;">
              Track Order
            </a>
          </div>
        </div>
      </div>
    `
    };

    await transporter.sendMail(mailOptions);
};
