# The Crimson Table
### A Taste Worth Remembering

## 1. Project Overview
The Crimson Table is a responsive, multi-page restaurant website created as part of the COM109 Client-Side Development module at Ulster University.
The website highlights a restaurant serving Nepali food. Information about the restaurant, menu, testimonials, food gallery and booking table form are provided on the website.
The goal of this project is to design an appealing, functional and interactive restaurant website using client-side web technologies.

## 2. Website Pages

The website includes six pages:
- Home (`index.html`): Introduction of the restaurant and access to other pages.
- About (`about.html`):Description of the restaurant and dining experience.
- Menu (`menu.html`): Display of meals such as Momo, Chicken Curry, Chowmein and Dal Bhat with their description and prices.
- Testimonials (`testimonials.html`): Display of sample customer testimonials.
- Gallery (`gallery.html`): Display of restaurant and food photos with interactive image preview.
- Contact (`contact.html`): Display of demonstration table-booking form.

## 3. Technologies Used

The website was built using:
- HTML5: To structure and add content to webpages.
- CSS3: To style webpages, make the website responsive, display grid and flexbox layouts, add transitions and animations.
- JavaScript: To validate booking form and store data in browser.
- jQuery:To create interactive elements and image animations.
- localStorage:To save the date, time and number of guests for most recent booking demonstration in browser.
- Visual Studio Code: To write and edit the website.
- Live Server: To run and test the website locally.

## 4. Website Features

### Responsive Design
The website layout is responsive due to CSS media queries.

### Restaurant Menu
The website displays food photos, description and prices.

### Interactive Gallery
Visitors can click on the photo in gallery to zoom it. The image preview can be closed by clicking the close button or pressing the Escape key.

### Booking Form
The visitors can enter their name, email, telephone, desired date, time, number of guests and requests.
Validation of booking form information is done using HTML and JavaScript.

### Browser Storage
The website uses localStorage technology to save date, time and number of guests for most recent booking demonstration in visitor's browser.
The booking form is created for coursework demonstration only and doesn't create any actual restaurant bookings.

### Accessibility
Accessibility features of the website include descriptive image text, form labels, keyboard focus indicators and skip navigation

## 5. Group Members and Contributions

This website was developed as part of a group coursework project for the COM109 Client-Side Development module at Ulster University.

| Group Member | Contributions |
| --- | --- |
| Salina Thapa | [Developed the Home, Contact, Menu, Gallery, and Testimonials pages using HTML. Worked on website navigation, accessibility, and the booking form structure. Created the js folder and organized journey.js to ensure the interactive Tasting Journey connects correctly to the About page] |
| [Suraj Magar] | [ Responsible for developing the About page and designing the website using CSS. Worked on responsive layouts, color schemes, typography, food images, the website favicon, and the .gitattributes configuration file.] |
| [Sanjil] | [Responsible for developing interactive features using JavaScript and jQuery, including booking form validation and gallery image previews. Also responsible for preparing the README.md file to document the project and individual contributions] |

## 6. How to Run the Website
1. Download and extract the project ZIP file.
2. Open the extracted folder in Visual Studio Code.
3. Right-click index.html and select "Open with Live Server".
4. Use the navigation menu to explore the six website pages.
The website can also be opened by double-clicking index.html.
An internet connection is required to load the jQuery library used for the interactive features.

## 7. GitHub Repository
The Crimson Table website uses Git for version control.
GitHub Repository Link: https://github.com/salishathapa584-crypto/CW-2-Client-side
Git was used to track changes and manage the development of the project.

## 8. Acknowledgements
This website was developed for the COM109 Client-Side Development coursework at Ulster University.
### AI Assistance
ChatGPT was used during development to help with HTML, CSS, JavaScript and jQuery, including code generation, explanations, debugging, styling suggestions and form validation.
The generated code was reviewed, modified and tested during the development process.
### Image Credits
The site uses the same dining room photograph for the background, home page, About page and gallery.

| File | Subject | Photographer | Source | Licence | Changes |
| --- | --- | --- | --- | --- | --- |
| `images/restro.jpg` | Restaurant dining room | Nilo Velez | [WordPress Photo Directory](https://wordpress.org/photos/photo/520677d649/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Resized to 1920 × 1280 and compressed |
| `images/thukpa.jpg` | A bowl of Thukpa | Arunabha.Goswami | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A_bowl_of_Thukpa.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Resized to 1200 × 800 and compressed under the same licence |
| `images/momo.jpg` | Steamed momo | Manjil Aryal | [WordPress Photo Directory](https://wordpress.org/photos/photo/9076a27f6d/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Resized and compressed to 1200 × 900 with a 4:3 crop |
| `images/curry.jpg` | Chicken curry | Mehedi Hasan | [WordPress Photo Directory](https://wordpress.org/photos/photo/5176a4616c/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Resized and compressed to 1200 × 900 |
| `images/samosa.jpg` | Samosa | Abhishek Chaurasiya | [WordPress Photo Directory](https://wordpress.org/photos/photo/351675d04e/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Resized and compressed to 1200 × 900 with a 4:3 crop |
| `images/chowmein.jpg` | Stir-fried noodles with vegetables | Mohammed Kateregga | [WordPress Photo Directory](https://wordpress.org/photos/photo/77169de76e/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Cropped to 4:3, resized to 1200 × 900 and compressed |
| `images/dal-bhat.jpg` | Dal bhat served on a brass thali | Alina Kakshapati | [WordPress Photo Directory](https://wordpress.org/photos/photo/26968aea0e/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Resized and compressed to 1200 × 900 |
| `images/selroti.jpg` | Sel roti with tea | KafleG | [WordPress Photo Directory](https://wordpress.org/photos/photo/9186572b0d/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Cropped to 4:3, resized to 1200 × 900 and compressed |

### External Libraries
jQuery 3.7.1 was used to implement interactive features, including the gallery image preview and booking information toggle.
