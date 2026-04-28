const nodemailer = require('nodemailer');


const transporter = nodemailer.createTransport({
  service: 'Gmail', 
  auth: {
    user: 'serviceairplane@gmail.com',   
    pass: 'jigpabvqmahevskn'     
  }
});


const sendBookingEmail = async (serviceProviderEmail, username, userPhoneNumber, userEmail,pendingbookingid,user_id,reqdate) => {
  try {
   
    const mailOptions = {
      from: 'serviceairplane@gmail.com', 
      to: serviceProviderEmail,  
      subject: 'New Booking Request - Confirmation Needed',
      html: `
        <h2>New Booking Request</h2>
        <p><strong>Username:</strong> ${username}</p>
        <p><strong>Phone Number:</strong> ${userPhoneNumber}</p>
        <p><strong>Email:</strong> ${userEmail}</p>
        <p><strong>Request Date:</strong>${new Date(reqdate)}</p>
        <p>The user has requested to book your service. Please confirm or cancel the booking:</p>
        <div style="margin-top: 20px;">
          <a href="http://localhost:9002/api/v1/pending/${pendingbookingid}" 
             style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Confirm</a>
          <a href="http://localhost:3000/cancel-booking/${user_id}" 
             style="background-color: #f44336; color: white; padding: 10px 20px; text-decoration: none; margin-left: 10px; border-radius: 5px;">Cancel</a>
        </div>
        <p style="color: grey; margin-top: 20px;">
          Note: This is an automated email, please do not reply to this message.
        </p>
      `
    };

    
    const info = await transporter.sendMail(mailOptions);
    return {success:true,info:info.response}
  } catch (error) {
    return {success:false,info:error}
  }
};


module.exports={sendBookingEmail}
