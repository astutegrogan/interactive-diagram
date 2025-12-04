# Hosting in Salesforce

## Option 1: Experience Cloud (Community) - Easiest

### Steps:
1. **Build your React app:**
   ```bash
   npm run build
   ```

2. **Create Static Resources in Salesforce:**
   - Setup → Static Resources → New
   - Upload the entire `dist` folder contents as a zip file
   - Name it `InteractiveDiagram`
   - Set Cache Control to "Public"

3. **Create a Visualforce Page:**
   ```apex
   <apex:page showHeader="false" sidebar="false">
       <html>
           <head>
               <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
           </head>
           <body>
               <div id="root"></div>
               <script src="{!$Resource.InteractiveDiagram + '/assets/index.js'}"></script>
           </body>
       </html>
   </apex:page>
   ```

4. **Add to Experience Cloud Site:**
   - Experience Builder → Add Component → Visualforce
   - Select your page
   - Publish the site

## Option 2: Lightning Web Component (More Work)

Would require converting React hooks to LWC patterns. Not recommended unless you need Lightning integration.

## Option 3: Heroku (If Available)

If your org has Heroku access:
1. Push code to GitHub
2. Heroku Dashboard → New App
3. Connect GitHub repo
4. Deploy branch
5. Get public URL

## Option 4: Code Builder + Static Resource

1. Use Code Builder to develop/edit
2. Build locally: `npm run build`
3. Upload `dist` folder as Static Resource
4. Create Visualforce page (see Option 1)

**Note:** Code Builder itself doesn't host, but you can use it to develop and then deploy via Static Resources.

