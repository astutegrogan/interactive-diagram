# Internal Hosting Options (Salesforce-Friendly)

If you need to keep this internal due to corporate policies, here are alternatives:

## Option 1: Salesforce Experience Cloud (Community)
- Deploy as a Lightning Web Component or Visualforce page
- Hosted entirely within Salesforce
- No external dependencies

## Option 2: Internal Server/Intranet
- Host on your company's internal web server
- Share via internal URL (e.g., `http://internal.company.com/diagram`)
- Requires IT support to set up

## Option 3: SharePoint/Confluence
- Embed as an iframe or static HTML
- Hosted on your company's approved collaboration platform
- Easy to share with colleagues

## Option 4: Salesforce Heroku (if available)
- If your org has Heroku access
- Deploy as a Heroku app
- Still technically "Salesforce" infrastructure

## Option 5: Local Development Server
- Run `npm run dev` locally
- Share via local network (e.g., `http://your-ip:5173`)
- Colleague needs to be on same network/VPN

## Option 6: Export as Static HTML
- Build the app: `npm run build`
- Share the `dist` folder
- Colleague opens `index.html` locally
- No hosting needed, but no live collaboration

