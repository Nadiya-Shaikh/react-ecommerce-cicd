# cARTit - E-commerce SPA (WT Lab 6, React Router)

Pages: Home, Shop (product listing), Product Details (/products/:productId),
Cart, Checkout (Cash on Delivery + card), Order Confirmation, 404.

## What to install
1. Node.js LTS (v20.19 or newer) from https://nodejs.org (npm comes with it).
2. VS Code (optional) from https://code.visualstudio.com
3. Check in a terminal / command prompt:

       node -v
       npm -v

## Run the project
1. Unzip `wtLAB6-Ecommerce.zip` and open the `wtLAB6-Ecommerce` folder in VS Code
   (File > Open Folder), then Terminal > New Terminal.
2. Install the packages, including react-router-dom (first time only, needs internet):

       npm install

3. Start the app:

       npm run dev

4. Open the address shown in the terminal (usually http://localhost:5173).
5. Press Ctrl + C in the terminal to stop it.

## Try these URLs
- /                           Home
- /products                   Shop
- /products?category=Fashion  Shop filtered by category (query string)
- /products/4                 Product Details (dynamic route)
- /products/99                Error handling (product does not exist)
- /cart, /checkout            Cart and Checkout
- /anything-else              404 page

## Product photos
Photos are in `public/images/photos/` (`p1.jpg` ... `p9.jpg`). To change one, save a new
photo with the same name (square or landscape on a plain background works best).
If a photo is missing, the drawing in `public/images/` is shown instead.

## Notes
- React Router v6 syntax: Routes, Route, Outlet, Link, NavLink, useParams, useNavigate,
  useSearchParams, Navigate.
- Cart state: useState + useContext (CartContext), also saved in localStorage.
- Fonts (Fraunces, DM Sans) load from Google Fonts when online and fall back to
  Georgia / system fonts when offline.
