
# Sattu Nithin | Developer Portfolio

A responsive personal portfolio showcasing my software engineering experience, technical skills, certifications and projects. Built with HTML, CSS and JavaScript and deployed on Vercel, with serverless APIs for an interactive AI assistant, coding activity and contact functionality.

**Live portfolio:** [nithin-portfolio-gules.vercel.app](https://nithin-portfolio-gules.vercel.app)

## Features

- Responsive layout for desktop, tablet and mobile devices.
- Light and dark themes with saved user preferences.
- Interactive project walkthroughs and architecture diagrams.
- Filterable project archive covering web development, SQL and data analysis.
- Internship experience, education, skills and certifications.
- Downloadable résumé and professional profile links.
- GitHub and LeetCode activity updates with dated snapshot fallbacks.
- AI-powered portfolio assistant with local fallback answers.
- Contact form with email delivery and an email-draft fallback.

## Featured Projects

| Project | Technologies | Source |
| --- | --- | --- |
| AI Resume Analyzer | Python, Django REST Framework, PostgreSQL, Celery, Redis, GPT-4o | [GitHub](https://github.com/sattunithin73/Resume-Analyzer) |
| NiDee E-Commerce Shopping Assistant | Python, Django, MySQL, OpenAI API | [GitHub](https://github.com/sattunithin73/E-Commerce-Web-Application-using-Chatbot) · [Live store](https://e-commerce-web-application-using-chatbot.onrender.com/) |
| Django Article Portal | Python, Django | [GitHub](https://github.com/sattunithin73/Django-Article-Project) |
| Employee Management System | MySQL, SQL | [GitHub](https://github.com/sattunithin73/Company-Employee-Management-System) |
| House Price Prediction | Python, machine learning | [GitHub](https://github.com/sattunithin73/HOUSE-PRICE-PREDICTION) |

The interactive walkthroughs are illustrative demonstrations. The resume analyzer walkthrough does not upload or process real files.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Serverless backend | Node.js, Vercel Functions |
| AI integration | OpenAI Responses API (GPT-4.1 mini) |
| Email service | Resend |
| Icons and typography | Lucide, Devicon, Manrope |
| Version control and deployment | Git, GitHub, Vercel |

## Project Structure

```text
Nithin_Portfolio/
├── api/
│   ├── activity.js       # GitHub and LeetCode activity
│   ├── chat.js           # AI portfolio assistant
│   └── contact.js        # Contact form email delivery
├── assets/              # Images, icons, fonts, résumé and licenses
├── index.html           # Portfolio content and layout
├── style.css            # Styling and responsive design
├── app.js               # Interactive frontend logic
└── README.md            # Project documentation
```

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/sattunithin73/Nithin_Portfolio.git
   cd Nithin_Portfolio
   ```

2. Open the project in VS Code:

   ```bash
   code .
   ```

3. Open `index.html` with Live Server, or run a local HTTP server with Python:

   ```bash
   python -m http.server 8000 --bind 127.0.0.1
   ```

4. Visit [http://localhost:8000](http://localhost:8000).

Static previews use local chat answers, dated activity snapshots and an email draft instead of the serverless APIs.

## Deployment on Vercel

1. Import the GitHub repository into Vercel.
2. Select the **Other** framework preset and the repository root, with no build command.
3. Keep the `api/` directory alongside `index.html`.
4. Configure the optional server-side environment variables below, then deploy.

| Environment variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Enables the AI assistant through the OpenAI Responses API |
| `RESEND_API_KEY` | Enables contact form delivery through Resend |
| `CONTACT_FROM` | Verified sender address for contact messages |

Never commit API keys or expose them in frontend code. Use a dedicated OpenAI project with Responses API access, usage alerts and rate limits for public traffic. Apply rate limiting to both `/api/chat` and `/api/contact`; the chat function's per-instance throttle is not a spending cap.

The activity endpoint caches public GitHub and LeetCode activity for 30 minutes. If a provider fails, its dated snapshot remains visible. The assistant sends the current question and up to two previous AI exchanges to OpenAI when available, with `store=false`; local answers are used on failure. Without email credentials, the contact form provides a prefilled email draft.

## Updating the Portfolio

- Edit `index.html` to update the biography, experience, featured projects and credentials.
- Edit `style.css` to change the layout, spacing, colors or themes.
- Edit `app.js` for the project archive, walkthroughs and local assistant answers.
- Update the curated portfolio facts in `api/chat.js` when updating the résumé or experience.
- Replace `assets/Sattu_Nithin_Resume.pdf` and update the version query in both résumé links to avoid stale browser caches.
- Replace `assets/profile.png` when updating the profile picture.

The bundled icon and font licenses are available in `assets/`.

## About Me

I'm Sattu Nithin, a Computer Science and Engineering graduate based in Hyderabad, India. My interests include Python full-stack development, backend engineering, REST APIs, databases and AI-powered applications.

## Connect With Me

- **Portfolio:** [Live website](https://nithin-portfolio-gules.vercel.app)
- **GitHub:** [sattunithin73](https://github.com/sattunithin73)
- **LinkedIn:** [Sattu Nithin](https://www.linkedin.com/in/sattu-nithin-63b00a286/)
- **LeetCode:** [Sattu_Nithin73](https://leetcode.com/u/Sattu_Nithin73/)
- **Email:** [nithins0073@gmail.com](mailto:nithins0073@gmail.com)

---

Developed by **Sattu Nithin**.
