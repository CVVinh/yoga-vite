import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { MainLayout } from 'src/layouts/main';
import { SimpleLayout } from 'src/layouts/simple';
import { spaNavData } from 'src/layouts/config-nav-spa';

import { SplashScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

const FaqsPage = lazy(() => import('src/pages/faqs'));
const PricingPage = lazy(() => import('src/pages/pricing'));
const PaymentPage = lazy(() => import('src/pages/payment'));
const ComingSoonPage = lazy(() => import('src/pages/coming-soon'));
const MaintenancePage = lazy(() => import('src/pages/maintenance'));
// Product
const ProductListPage = lazy(() => import('src/pages/product/list'));
const ProductDetailsPage = lazy(() => import('src/pages/product/details'));
const ProductCheckoutPage = lazy(() => import('src/pages/product/checkout'));
// Blog
const PostListPage = lazy(() => import('src/pages/post/list'));
const PostDetailsPage = lazy(() => import('src/pages/post/details'));
// Error
const Page500 = lazy(() => import('src/pages/error/500'));
const Page403 = lazy(() => import('src/pages/error/403'));
const Page404 = lazy(() => import('src/pages/error/404'));
// Blank
const BlankPage = lazy(() => import('src/pages/blank'));
// Spa
const SpaAboutPage = lazy(() => import('src/pages/spa/about'));
const SpaServicesPage = lazy(() => import('src/pages/spa/services'));
const SpaServiceDetailsPage = lazy(() => import('src/pages/spa/service-details'));
const SpaTrainingPage = lazy(() => import('src/pages/spa/training'));
const SpaBlogPage = lazy(() => import('src/pages/spa/blog'));
const SpaBlogDetailsPage = lazy(() => import('src/pages/spa/blog-details'));
const SpaCareersPage = lazy(() => import('src/pages/spa/careers'));
const SpaOffersPage = lazy(() => import('src/pages/spa/offers'));
const SpaContactPage = lazy(() => import('src/pages/spa/contact'));
const SpaBookingPage = lazy(() => import('src/pages/spa/booking'));
const SpaGalleryPage = lazy(() => import('src/pages/spa/gallery'));
const SpaWellnessPage = lazy(() => import('src/pages/spa/wellness'));
const SpaMembershipPage = lazy(() => import('src/pages/spa/membership'));

// ----------------------------------------------------------------------

export const mainRoutes = [
  {
    element: (
      <Suspense fallback={<SplashScreen />}>
        <Outlet />
      </Suspense>
    ),
    children: [
      {
        element: (
          <MainLayout data={{ nav: spaNavData }}>
            <Outlet />
          </MainLayout>
        ),
        children: [
          {
            path: 'about-us',
            element: <SpaAboutPage />,
          },
          {
            path: 'gioi-thieu',
            element: <SpaAboutPage />,
          },
          {
            path: 'services',
            children: [
              { element: <SpaServicesPage />, index: true },
              { path: ':slug', element: <SpaServiceDetailsPage /> },
            ],
          },
          {
            path: 'dich-vu',
            element: <SpaServicesPage />,
          },
          {
            path: 'training',
            element: <SpaTrainingPage />,
          },
          {
            path: 'dao-tao',
            element: <SpaTrainingPage />,
          },
          {
            path: 'blog',
            children: [
              { element: <SpaBlogPage />, index: true },
              { path: ':slug', element: <SpaBlogDetailsPage /> },
            ],
          },
          {
            path: 'careers',
            element: <SpaCareersPage />,
          },
          {
            path: 'tuyen-dung',
            element: <SpaCareersPage />,
          },
          {
            path: 'offers',
            element: <SpaOffersPage />,
          },
          {
            path: 'goi-uu-dai',
            element: <SpaOffersPage />,
          },
          {
            path: 'contact',
            element: <SpaContactPage />,
          },
          {
            path: 'contact-us',
            element: <SpaContactPage />,
          },
          {
            path: 'lien-he',
            element: <SpaContactPage />,
          },
          {
            path: 'booking-online',
            element: <SpaBookingPage />,
          },
          {
            path: 'dat-lich-online',
            element: <SpaBookingPage />,
          },
          {
            path: 'gallery',
            element: <SpaGalleryPage />,
          },
          {
            path: 'wellness-library',
            element: <SpaWellnessPage />,
          },
          {
            path: 'membership',
            element: <SpaMembershipPage />,
          },
          {
            path: 'faqs',
            element: <FaqsPage />,
          },
          {
            path: 'blank',
            element: <BlankPage />,
          },
          {
            path: 'product',
            children: [
              { element: <ProductListPage />, index: true },
              { path: 'list', element: <ProductListPage /> },
              { path: ':id', element: <ProductDetailsPage /> },
              { path: 'checkout', element: <ProductCheckoutPage /> },
            ],
          },
          {
            path: 'post',
            children: [
              { element: <PostListPage />, index: true },
              { path: 'list', element: <PostListPage /> },
              { path: ':title', element: <PostDetailsPage /> },
            ],
          },
        ],
      },
      {
        path: 'pricing',
        element: (
          <SimpleLayout>
            <PricingPage />
          </SimpleLayout>
        ),
      },
      {
        path: 'payment',
        element: (
          <SimpleLayout>
            <PaymentPage />
          </SimpleLayout>
        ),
      },
      {
        path: 'coming-soon',
        element: (
          <SimpleLayout content={{ compact: true }}>
            <ComingSoonPage />
          </SimpleLayout>
        ),
      },
      {
        path: 'maintenance',
        element: (
          <SimpleLayout content={{ compact: true }}>
            <MaintenancePage />
          </SimpleLayout>
        ),
      },
      { path: '500', element: <Page500 /> },
      { path: '404', element: <Page404 /> },
      { path: '403', element: <Page403 /> },
    ],
  },
];
