import { createRoot } from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import './app.css';
import { router } from './router/router';

const rootElement = document.getElementById('root')!;
const root = createRoot(rootElement);

root.render(<RouterProvider router={router} />);
