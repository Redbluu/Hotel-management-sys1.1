const Xendit = require('xendit-node');

const xendit = new Xendit({
  secretKey: 'xnd_development_QnA4LaCY76eYZFfz5DT3RNt5pgr7iD9Oz5RzirQq9haI3Xsam3z3eteZfGypqY'
});

const ewalletService = xendit.EWallet;

async function testEWalletCharge() {
  try {
    const ewalletChargePayload = {
      reference_id: 'test-booking-123',
      currency: 'PHP',
      amount: 1000,
      checkout_method: 'ONE_TIME_PAYMENT',
      channel_code: 'PAYMAYA',
      channel_properties: {
        success_redirect_url: 'http://localhost:5173/payment-success?bookingId=test-booking-123',
        failure_redirect_url: 'http://localhost:5173/payment-failed?bookingId=test-booking-123'
      }
    };

    console.log('Testing eWallet charge payload:', JSON.stringify(ewalletChargePayload, null, 2));
    
    // Check available methods
    console.log('Available methods on ewalletService:', Object.getOwnPropertyNames(ewalletService));
    console.log('ewalletService constructor:', ewalletService.constructor.name);
    console.log('ewalletService prototype:', Object.getOwnPropertyNames(ewalletService.constructor.prototype));
    
    // Try different possible method names
    if (typeof ewalletService.createEWalletCharge === 'function') {
      const ewalletCharge = await ewalletService.createEWalletCharge(ewalletChargePayload);
      console.log('Success! eWallet charge created:', JSON.stringify(ewalletCharge, null, 2));
    } else if (typeof ewalletService.createPayment === 'function') {
      const ewalletCharge = await ewalletService.createPayment(ewalletChargePayload);
      console.log('Success! eWallet payment created:', JSON.stringify(ewalletCharge, null, 2));
    } else {
      console.log('No suitable method found. Trying direct API call...');
      
      // Try direct API call using axios - use payment_requests endpoint for Philippines e-wallets
      const axios = require('axios');
      
      // Create payment request payload for Philippines e-wallets
       const paymentRequestPayload = {
         amount: 1000,
         currency: 'PHP',
         payment_method: {
           type: 'EWALLET',
           reusability: 'ONE_TIME_USE',
           ewallet: {
             channel_code: 'PAYMAYA',
             channel_properties: {
                success_return_url: 'http://localhost:5173/payment-success',
                failure_return_url: 'http://localhost:5173/payment-failed',
                cancel_return_url: 'http://localhost:5173/payment-cancelled'
              }
           }
         },
         reference_id: 'test-booking-123'
       };
      
      const response = await axios.post('https://api.xendit.co/payment_requests', paymentRequestPayload, {
        headers: {
          'Authorization': 'Basic ' + Buffer.from('xnd_development_QnA4LaCY76eYZFfz5DT3RNt5pgr7iD9Oz5RzirQq9haI3Xsam3z3eteZfGypqY' + ':').toString('base64'),
          'Content-Type': 'application/json',
          'API-Version': '2022-07-07'
        }
      });
      
      console.log('Success! Direct API call:', JSON.stringify(response.data, null, 2));
    }
  } catch (error) {
      console.log('Error details:', error);
      console.log('Error message:', error.message);
      console.log('Error code:', error.code);
      if (error.response && error.response.data) {
        console.log('API Error details:', JSON.stringify(error.response.data, null, 2));
      }
  }
}

testEWalletCharge();