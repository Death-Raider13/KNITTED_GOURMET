# Environment Variables Setup

This document outlines all the environment variables needed to run the KNITTED_GOURMET e-commerce platform.

## Required Environment Variables

### Supabase Configuration
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
\`\`\`

### Email Configuration (for notifications and order confirmations)
\`\`\`env
# Using Resend (recommended)
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=noreply@yourdomain.com

# Alternative: Using SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
\`\`\`

### Payment Integration (choose one or more)
\`\`\`env
# Paystack (recommended for Nigeria)
PAYSTACK_SECRET_KEY=sk_test_your_paystack_secret_key
PAYSTACK_PUBLIC_KEY=pk_test_your_paystack_public_key

# Flutterwave
FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST-your_flutterwave_secret_key
FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-your_flutterwave_public_key

# Stripe (for international payments)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
\`\`\`

### File Storage (for product images)
\`\`\`env
# Using Cloudinary (recommended)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Alternative: Using AWS S3
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your_bucket_name
\`\`\`

### Application Configuration
\`\`\`env
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=KNITTED_GOURMET
NEXT_PUBLIC_SITE_DESCRIPTION=Premium Nigerian handmade products and crafts

# Admin Configuration
ADMIN_EMAILS=admin1@example.com,admin2@example.com
JWT_SECRET=your_jwt_secret_key

# Analytics (optional)
GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
FACEBOOK_PIXEL_ID=your_facebook_pixel_id
\`\`\`

### SMS Notifications (optional)
\`\`\`env
# Using Termii (Nigerian SMS service)
TERMII_API_KEY=your_termii_api_key
TERMII_SENDER_ID=KNITTED

# Alternative: Using Twilio
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890
\`\`\`

## Setup Instructions

### 1. Supabase Setup
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Go to Settings > API to get your URL and keys
3. Run the SQL scripts in the `scripts/` folder to set up your database
4. Enable email authentication in Authentication > Settings

### 2. Email Service Setup (Resend - Recommended)
1. Go to [resend.com](https://resend.com) and create an account
2. Add your domain and verify it
3. Generate an API key
4. Set up your sending domain

### 3. Payment Setup (Paystack - Recommended for Nigeria)
1. Go to [paystack.com](https://paystack.com) and create an account
2. Complete your business verification
3. Get your API keys from Settings > API Keys & Webhooks
4. Set up webhooks for payment notifications

### 4. File Storage Setup (Cloudinary - Recommended)
1. Go to [cloudinary.com](https://cloudinary.com) and create an account
2. Get your cloud name, API key, and API secret from the dashboard
3. Set up upload presets for different image types

### 5. Local Development
Create a `.env.local` file in your project root with all the environment variables:

\`\`\`env
# Copy this template and fill in your actual values
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

RESEND_API_KEY=
EMAIL_FROM=

PAYSTACK_SECRET_KEY=
PAYSTACK_PUBLIC_KEY=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=KNITTED_GOURMET
\`\`\`

### 6. Production Deployment
When deploying to Vercel, Netlify, or other platforms:
1. Add all environment variables in your deployment platform's settings
2. Update `NEXT_PUBLIC_BASE_URL` to your production domain
3. Use production API keys instead of test keys
4. Set up proper CORS settings in your external services

## Security Notes
- Never commit `.env.local` or `.env` files to version control
- Use different API keys for development and production
- Regularly rotate your API keys
- Set up proper CORS policies for your external services
- Use HTTPS in production for all external API calls
