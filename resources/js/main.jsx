import React, { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom'
import ReactDOM from 'react-dom/client';

import router from './AppRouter';

ReactDOM.createRoot(document.getElementById('app')).render(
    <Suspense fallback={<div>Loading...</div>}>
        <RouterProvider router={router} />
    </Suspense>
);
