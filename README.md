# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Firebase Deployment

This project is configured for Firebase hosting. To deploy your ViBlog:

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)

2. Copy your project's configuration values to `.env.local`:
   ```
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
   VITE_FIREBASE_PROJECT_ID=your_project_id_here
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
   VITE_FIREBASE_APP_ID=your_app_id_here
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id_here
   ```

3. Install Firebase tools globally (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

4. Login to Firebase:
   ```bash
   firebase login
   ```

5. Update `.firebaserc` with your Firebase project ID:
   ```json
   {
     "projects": {
       "default": "your-firebase-project-id"
     }
   }
   ```

6. Build and deploy the project:
   ```bash
   npm run deploy
   ```

The deployment will build the project and upload it to Firebase hosting. Your ViBlog will be available at `https://your-project-id.firebaseapp.com`

## GitHub Actions Deployment Pipeline

This project includes a GitHub Actions workflow for automatic deployment to Firebase Hosting:

1. **Workflow File**: `.github/workflows/deploy.yml`
2. **Trigger**: Automatically deploys on pushes to `main` or `master` branches
3. **Process**: 
   - Checks out code
   - Sets up Node.js environment
   - Installs dependencies
   - Builds the project
   - Deploys to Firebase Hosting

### Setting Up GitHub Actions

1. Generate a Firebase service account key in Firebase Console
2. Add the following secrets to your GitHub repository:
   - `FIREBASE_SERVICE_ACCOUNT`: Firebase service account JSON
   - `VITE_FIREBASE_API_KEY`: Your Firebase API key
   - `VITE_FIREBASE_AUTH_DOMAIN`: Your Firebase auth domain
   - `VITE_FIREBASE_PROJECT_ID`: Your Firebase project ID
   - `VITE_FIREBASE_STORAGE_BUCKET`: Your Firebase storage bucket
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`: Your Firebase messaging sender ID
   - `VITE_FIREBASE_APP_ID`: Your Firebase app ID
   - `VITE_FIREBASE_MEASUREMENT_ID`: Your Firebase measurement ID

The pipeline will automatically deploy your ViBlog whenever you push changes to your main branch!

## Firestore Security Rules

The application implements role-based access control with the following permissions:

- **Anonymous Users**: Can read all public content (portfolio data, blog posts, etc.)
- **Registered Users**: Can read all public content 
- **Admin Users**: Can read all public content AND read/write/update/delete in admin views

The security rules are defined in `firestore.rules` and include:
- Public content collections (content, education, experience, projects, blog) are readable by everyone
- Write access to content collections is restricted to admin users only
- Newsletter subscriptions can be created by anyone but only admins can read/manage them
- User profiles can only be read/written by the user themselves or admins
- Admin and editor lists are only accessible by admins

To deploy the security rules:
```bash
firebase deploy --only firestore
```
