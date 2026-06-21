import { paths } from 'src/routes/paths';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export const spaNavData = [
  { title: 'Trang chủ', path: '/', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  {
    title: 'Giới thiệu',
    path: paths.spa.about,
    icon: <Iconify width={22} icon="solar:info-circle-bold-duotone" />,
  },
  {
    title: 'Dịch vụ',
    path: paths.spa.services,
    icon: <Iconify width={22} icon="solar:leaf-bold-duotone" />,
    children: [
      {
        subheader: 'Dịch vụ',
        items: [
          { title: 'Tất cả dịch vụ', path: paths.spa.services },
          { title: 'Massage trị liệu', path: paths.spa.serviceDetails('massage-tri-lieu') },
          { title: 'Chăm sóc da mặt', path: paths.spa.serviceDetails('cham-soc-da-mat') },
          { title: 'Liệu pháp body', path: paths.spa.serviceDetails('lieu-phap-body') },
          { title: 'Aromatherapy', path: paths.spa.serviceDetails('aromatherapy') },
          { title: 'Tóc & da đầu', path: paths.spa.serviceDetails('cham-soc-toc-da-dau') },
          { title: 'Couple VIP', path: paths.spa.serviceDetails('couple-vip-retreat') },
        ],
      },
    ],
  },
  {
    title: 'Gói ưu đãi',
    path: paths.spa.offers,
    icon: <Iconify width={22} icon="solar:tag-price-bold-duotone" />,
  },
  {
    title: 'Khám phá',
    path: paths.spa.gallery,
    icon: <Iconify width={22} icon="solar:gallery-wide-bold-duotone" />,
    children: [
      {
        subheader: 'Nội dung',
        items: [
          { title: 'Đào tạo', path: paths.spa.training },
          { title: 'Blog', path: paths.spa.blog },
          { title: 'Gallery EN/VI', path: paths.spa.gallery },
          { title: 'Thư viện wellness', path: paths.spa.wellness },
          { title: 'Hội viên', path: paths.spa.membership },
          { title: 'Tuyển dụng', path: paths.spa.careers },
        ],
      },
    ],
  },
  {
    title: 'Liên hệ',
    path: paths.spa.contact,
    icon: <Iconify width={22} icon="solar:phone-bold-duotone" />,
  },
  {
    title: 'Đặt lịch',
    path: paths.spa.booking,
    icon: <Iconify width={22} icon="solar:calendar-add-bold-duotone" />,
  },
];
