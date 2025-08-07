# AnidraRPMWebUI
1. npm install
2. npm run start  - local
3. npm run build
4. npm run aws-upload - Deploy to S3 bucket


DEPLOYMENT
1. Create S3 bucket ( name should be same as custom domain name)
2. Upload the latest content to S3 bucket ( Copy source code)
3. Create certficate for custom domain using ACM ( SSL - HTTPS)
4. Create CloudFront ( Link S3 bucket + ACM )
5. Add 'A' record in Route53 ( Link CF)
