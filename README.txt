CRUNCH & MUNCH - BEGINNER SETUP GUIDE
=====================================

WHAT IS INCLUDED?
- index.html       Home page
- menu.html        Menu with search and filters
- cart.html        Shopping cart and checkout
- offers.html      Combo offers
- contact.html     About and contact page
- css/style.css    All website styling
- js/app.js        Menu data, cart, filters and interactions

HOW TO RUN THE WEBSITE
1. Download and extract the ZIP file.
2. Open the extracted "crunch_and_munch" folder in Visual Studio Code.
3. Install the VS Code extension called "Live Server" (by Ritwick Dey), if you do not already have it.
4. In VS Code, right-click index.html.
5. Select "Open with Live Server".
6. Your website should open in your browser.
7. Use the navigation links to visit Menu, Offers, Cart and About / Contact.

IMPORTANT CUSTOMISATIONS BEFORE USING FOR A REAL SHOP
1. Open js/app.js.
2. Find: const whatsappNumber="91XXXXXXXXXX";
3. Replace it with the shop's WhatsApp number, including India's country code 91, without + or spaces.
   Example format only: 919876543210
4. In contact.html, replace the sample address and phone number.
5. In js/app.js, replace YOUR-EMAIL@example.com with the shop's email address.
6. Edit the PRODUCTS array in js/app.js to change names, prices, descriptions and image URLs.
7. Edit the OFFERS array to change combo contents and prices.

HOW THE CART WORKS
- The cart uses browser localStorage, so items remain after refreshing the same browser.
- Add to Cart adds an item.
- The Cart page allows quantity changes and removal.
- Checkout collects customer details and prepares a WhatsApp message.
- The sample WhatsApp number is deliberately a placeholder.

IMPORTANT LIMITATIONS
This is a front-end starter website. It does not yet have:
- A database or admin dashboard
- Automatic order storage for the restaurant
- Online payment gateway
- Live delivery tracking
- Server-side order confirmation

For a real commercial ordering system, add a backend (for example PHP + MySQL), validate orders on the server, and integrate a trusted payment provider. Do not collect or store card details yourself.

IMAGE AND INTERNET NOTE
Google Fonts and the sample food photos use internet links. Replace sample photos with your own shop's approved food photos for a real business. Some sample image links may need replacement if a provider changes or removes them.
